






import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BaseService } from './base.service';
import { ProductLineDataSource } from '../models/dataSource/product_line_data_source';
import {  Observable, Subject, map } from 'rxjs';
import { InfoPrimaryDataSource, PrincipalDatasource } from '../models/dataSource/principal_data_source';





@Injectable({providedIn: 'root'})
export class LineProductDataSourceService extends BaseService {

  infoPrimaryDataSource$  :Subject<InfoPrimaryDataSource> = new Subject();;


    constructor(public http: HttpClient) {
        super(http);
        
    }



    getInfoPrimaryDataSourceObs() {
      return this.infoPrimaryDataSource$.asObservable();
    }

    public _add(data:ProductLineDataSource) {
        return this.create('product-line-data-sources/', data)
          .pipe(map(res => {

            return res;
          }));
      }

      public _addSecondaryDataSource(data) {
        return this.create('secondary-product-line-data-sources/', data)
          .pipe(map(res => {

            return res;
          }));
      }


      public _deleteSecondaryDataSource(id) {
        return this.delete(`secondary-product-line-data-sources/${id}/`)
          .pipe(map(res => {
            return res;
          }));
    }


    public _delete(id) {
        return this.delete(`product-line-data-sources/${id}/`)
          .pipe(map(res => {
            return res;
          }));
    }



    findDataSourceByIdLineProduct(id): Observable<ProductLineDataSource>{

          return this.getData(`product-line-data-sources/${id}/`)
          .pipe(
            map((data: ProductLineDataSource)=>{
           return data;
          })  
          );
    }

    findSecondaryDataSourceByIdLineProduct(id): Observable<PrincipalDatasource>{

        return this.getData(`product-lines/${id}/principal_data_sources/`)
        .pipe(
          map((data: PrincipalDatasource)=>{
         return data;
        })  
        );

    }

    




    
}