




import { Injectable } from '@angular/core';
import { BaseService } from './base.service';
import { HttpClient } from '@angular/common/http';
import {catchError, finalize, map, shareReplay, tap } from "rxjs/operators";
import { BehaviorSubject, Observable, throwError,  } from 'rxjs';
import { LineProduct } from '../models/line-product';
import { MessagesService } from '../../messages/messages.service';
import { ToastService } from '../../toast/toast.service';
@Injectable({providedIn: 'root'})
export class LineProductTableService extends BaseService {

    idLineProductObj$   = new BehaviorSubject<number>(0);
    idLineProductsObjObs = this.idLineProductObj$.asObservable()
  
    lineProductObj$   = new BehaviorSubject<LineProduct>(new LineProduct());
    lineProductsObjObs = this.lineProductObj$.asObservable()

   private  total$   = new BehaviorSubject<number>(0);
    totalObs = this.total$.asObservable() 

    private lineProducts$ = new BehaviorSubject<LineProduct[]>([]);
    lineProductsObs = this.lineProducts$.asObservable()

  

    private loading = new BehaviorSubject<boolean>(true);
    loadindObs :Observable<boolean> = this.loading.asObservable()
  

    constructor(public http: HttpClient ,  private messagesService :MessagesService , public toastService: ToastService) {
        super(http); 
     }



    public _get(){

        return this.getData("product-lines")
        .pipe(map((res:LineProduct[]) => {
          return res;
        }) , 
      shareReplay());
      }

     findAllLineProduct(){
        return this.getData("product-lines")
        .pipe(
            tap(() => this.loading.next(true)),
          map((data: LineProduct[])=>{
         let linesProducts = data
         const total = data.length;
       
         return {linesProducts , total};
        })  ,
        catchError(err => {
            let message: string;
            if (err.error && err.error.detail === "Not found.") {
                message = "La grille demandée n'a pas été trouvée.";
            } else {
                message = "Désolé ! L'opération demandée n'a pas été effectuée correctement, veuillez réessayer plus tard.";
            }
            this.messagesService.showErrors(message);
            return throwError(err);
        }),
        finalize(() => this.loading.next(false))

    ).subscribe((data)=>{
       
        
        this.lineProducts$.next(data.linesProducts)
        this.total$.next(data.total)
    })

     }


     addLineProduct(data){

        return this.create('product-lines/', data)
        .pipe(
            map(res => {
      
          return res;
        }),
        tap((res:any)=>{
   
            this.toastService.show(
              `${res.product_line_label} ajouté avec succes`,
              { classname: 'border border-success fw-bold', delay: 1000 }
            );
        
        }),
        catchError(err => {
            let message: string;
            if (err.error && err.statut ) {
                message =  err.error.detail;
            } else {
                message = "Désolé ! L'opération demandée n'a pas été effectuée correctement, veuillez réessayer plus tard.";
            }
            this.messagesService.showErrors(message);
            return throwError(err);
        }),
    );


     }


     updateLineProduct(data){

        return this.update(`product-lines/${data.id}/`, data)
        .pipe(
            map(res => {
      
          return res;
        }),
        tap((res:any)=>{
   
            this.toastService.show(
              `${res.product_line_label} modifié avec succes`,
              { classname: 'border border-success fw-bold', delay: 1000 }
            );
        
        }),
        catchError(err => {
            let message: string;
            if (err.error && err.statut ) {
                message =  err.error.detail;
            } else {
                message = "Désolé ! L'opération demandée n'a pas été effectuée correctement, veuillez réessayer plus tard.";
            }
            this.messagesService.showErrors(message);
            return throwError(err);
        }),
    );


     }


     deleteLineProduct(id){

        return this.delete(`product-lines/${id}/`)
        .pipe(
            map(res => {
      
          return res;
        }),
        tap((res:any)=>{
   
            this.toastService.show(
              `ligne  supprimé avec succes`,
              { classname: 'border border-success fw-bold', delay: 1000 }
            );
        
        }),
        catchError(err => {
            let message: string;
            if (err.error && err.statut ) {
                message =  err.error.detail;
            } else {
                message = "Désolé ! L'opération demandée n'a pas été effectuée correctement, veuillez réessayer plus tard.";
            }
            this.messagesService.showErrors(message);
            return throwError(err);
        }),
    );


     }

     public getLineProductById(id:number):Observable<LineProduct>{

        return this.getData(`product-lines/${id}/`).pipe(
            map((res:LineProduct) => {
          return res;
        }),
        
    
    );
  
      }

    


}