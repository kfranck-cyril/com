


import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, Subject, map, switchMap, tap } from 'rxjs';
import { LineProduct } from '../models/line-product';
import { BaseService } from './base.service';
interface SearchResult {
    linesProducts: LineProduct[];
    total: number;
  }
  interface State {
    page: number;
    pageSize: number;
    searchTerm: string;
  }

  function matches(lineProduct: LineProduct, term: string) {
    return lineProduct.product_line_label.toLowerCase().includes(term.toLowerCase());
  }

@Injectable({providedIn: 'root'})
export class LineProductService extends BaseService {

    
    idLineProduct$   = new BehaviorSubject<number>(0);
    lineProduct$   = new BehaviorSubject<LineProduct>(new LineProduct());
    private loading = new BehaviorSubject<boolean>(true);
    private search = new Subject<void>();
    private lineProducts = new BehaviorSubject<LineProduct[]>([]);
    private total = new BehaviorSubject<number>(0);
    private state: State = {
        page: 1,
        pageSize: 4,
        searchTerm: ''
      };

    constructor(public http: HttpClient) {
        super(http); 
        this.search.pipe(
            tap(() => this.loading.next(true)),
            switchMap(() => this._search()), 
            tap(() => this.loading.next(false))
        ).subscribe(result => {
            this.lineProducts.next(result.linesProducts);
            this.total.next(result.total);
          });
          this.search.next();
    }

    getLineProductObs() {
      return this.lineProduct$.asObservable();
    }

    getIdLineProductObs(){
      return this.idLineProduct$.asObservable();
    }
    

    get _lineProducts (){ return this.lineProducts.asObservable();}
    get _total() { return this.total.asObservable(); }
    get _loading() { return this.loading.asObservable(); }
    get _page() { return this.state.page; }
    get _pageSize() { return this.state.pageSize; }
    get _searchTerm() { return this.state.searchTerm; }

    set _page(page: number) { this._set({page}); }
  set _pageSize(pageSize: number) { this._set({pageSize}); }
  set _searchTerm(searchTerm: string) { this._set({searchTerm}); }

  private _set(patch: Partial<State>) {
    Object.assign(this.state, patch);
    this.search.next();
  }
   
    private _search(): Observable<SearchResult>{
        const {pageSize, page, searchTerm} = this.state;

          return this.getData("product-lines")
          .pipe(
            map((data: LineProduct[])=>{
           let linesProducts = data.filter(element => matches(element, searchTerm));
           const total = data.length;
           linesProducts = linesProducts.slice((page - 1) * pageSize, (page - 1) * pageSize + pageSize);
           return {linesProducts , total};
          })  
          
          );
    }

    public _add(data) {
      return this.create('product-lines/', data)
        .pipe(map(res => {
          this.search.next();
          return res;
        }));
    }

    public _get(){

      return this.getData("product-lines")
      .pipe(map((res:LineProduct[]) => {
        return res;
      }));
    }

    public _update(data) {
      return this.update(`product-lines/${data.id}/`, data)
        .pipe(map(res => {
        this.search.next();
          return res;
        }));
    }

    public _delete(id) {
      return this.delete(`product-lines/${id}/`)
        .pipe(map(res => {
          this.search.next();
          return res;
        }));
    }


    public _getLineProductById(id:number):Observable<LineProduct>{

      return this.getData(`product-lines/${id}/`).pipe(map((res:LineProduct) => {
        return res;
      }));

    }
    

  
}