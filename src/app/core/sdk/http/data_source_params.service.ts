
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, Subject, map, switchMap, tap } from 'rxjs';

import { BaseService } from './base.service';
import { ApiResponse } from '../models/api_response';
import { DataSourceResult } from '../models/dataSource/data_source_result';
import { TableModel } from '../models/table/table';
import { DataSourceField } from '../models/dataSource/data_source_field';
import { DataSourceInfos } from '../models/dataSource/data_source_infos';
import { DataSourceParams } from '../models/dataSource/data_source_params';


interface SearchResult {
  //  dataSourceResults :[];
  dataSourceResults:  DataSourceResult<DataSourceInfos>[]
  total: number;
}
interface State {
  page: number;
  pageSize: number;
  searchTerm: string;
}



function matches(dataSourceResult: DataSourceResult<DataSourceInfos>, term: string) {
  return dataSourceResult.name.toLowerCase().includes(term.toLowerCase());
}

@Injectable({ providedIn: 'root' })
export class DataSourceResultService extends BaseService {

  private search = new Subject<void>();
  // private dataSourceResults$ = new BehaviorSubject<DataSourceResult<string>[]>([]);
  private dataSourceInfos$ = new BehaviorSubject<DataSourceResult<DataSourceInfos>[]>([]);


  private loading$ = new BehaviorSubject<boolean>(true);
  private total$ = new BehaviorSubject<number>(0);
  private state: State = {
    page: 1,
    pageSize: 4,
    searchTerm: ''
  };


  constructor(public http: HttpClient) {
    super(http);

    this.search.pipe(
      tap(() => this.loading$.next(true)),
      switchMap(() => this._search()),
      tap(() => this.loading$.next(false))
    ).subscribe(result => {

      this.dataSourceInfos$.next(result.dataSourceResults);
      this.total$.next(result.total);
    });
    this.search.next();

  }


  get _dataSourceInfos() { return this.dataSourceInfos$.asObservable(); }
  get _total() { return this.total$.asObservable(); }
  get _loading() { return this.loading$.asObservable(); }
  get _page() { return this.state.page; }
  get _pageSize() { return this.state.pageSize; }
  get _searchTerm() { return this.state.searchTerm; }

  set _page(page: number) { this._set({ page }); }
  set _pageSize(pageSize: number) { this._set({ pageSize }); }
  set _searchTerm(searchTerm: string) { this._set({ searchTerm }); }



  get() {

  
   
    return this.getData("data-sources")
      .pipe(
        map((data: ApiResponse<DataSourceResult<string>>) => {

          let dataSourceResults: DataSourceResult<string>[] = [];

          dataSourceResults = data.results

          return dataSourceResults;
        })
      )
  }

  private _set(patch: Partial<State>) {
    Object.assign(this.state, patch);
    this.search.next();
  }

  // :Observable<SearchResult>

  private _search(): Observable<SearchResult> {
    const { pageSize, page, searchTerm } = this.state;

    return this.getData('data-sources').pipe(
      map((data: ApiResponse<DataSourceResult<DataSourceInfos>>) => {
        let dataSourceResults = data.results.filter(element => matches(element, searchTerm));
        const total = data.results.length;

        dataSourceResults = dataSourceResults.slice((page - 1) * pageSize, (page - 1) * pageSize + pageSize);

        return { dataSourceResults, total };
      })
    )
  }


  public _add(data: DataSourceResult<DataSourceParams>) {
    return this.create('data-sources/', data)
      .pipe(map(res => {
        this.search.next();
        return res;
      }));
  }


  public _delete(id) {
    return this.delete(`data-sources/${id}/`)
      .pipe(map(res => {
        this.search.next();
        return res;
      }));
  }

  public  getDatSourceTable(idDataSource: string): Observable<TableModel[]> {
    return this.getData(`data-sources/${idDataSource}/data_source_tables`)
      .pipe(
        map((data: ApiResponse<TableModel>) => {

          let tableModels: TableModel[] = [];

          tableModels = data.results

          return tableModels;
        })
      )
  }

  public findColumnsByTableNameAndIdDataSource(idDataSource: string, tableName: string) {

    return this.getData(`data-sources/${idDataSource}/table_fields/?table_name=${tableName}`)
      .pipe(
        map((data: DataSourceField) => {

          let tableField: string[] = [];

          tableField = data.results

          return tableField;
        })
      )

  }public findValueByColumnName(idDataSource: string, tableName: string , columnName: string) {

    return this.getData(`data-sources/${idDataSource}/column_contains/?table_name=${tableName}&column=${columnName}`)
      .pipe(
        map((data: ApiResponse<string>) => {

          let columnValue: string[] = [];

          columnValue = data.results

          return columnValue;
        })
      )

  }


  



}