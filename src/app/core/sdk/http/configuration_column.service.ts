



import { Injectable } from '@angular/core';
import { BaseService } from './base.service';
import { HttpClient } from '@angular/common/http';
import {  map } from 'rxjs';
import { ConfigColumn } from '../models/column-parameter/config_column_parameter';
import { CalculateField } from '../models/calculate-field/calculate_field';

@Injectable({providedIn: 'root'})
export class ConfigurationColumnService extends BaseService {



    constructor(public http: HttpClient) {
        super(http);
     }




     public _add(data :ConfigColumn) {
      return this.create('advanced-rule-parameters/', data)
        .pipe(map(res => {
          return res;
        }));
    }


     getInfosColumnConfigFromByIdLineProduct(type,id){
        return this.getData(`advanced-rule-parameters/?source_type=${type}&product_line=${id}`)
        .pipe(
          map((data:ConfigColumn[])=>{
            let dataFromDataBases : ConfigColumn[] =[]
            dataFromDataBases = data
         return dataFromDataBases;
        })  
        );
    }



    createCalculateField(data:CalculateField){
      return this.create('complex-columns/', data)
      .pipe(map(res => {
        return res;
      }));
    }

    getDataCalculateField(id){
      return this.getData(`complex-columns/?product_line=${id}`)
      .pipe(
        map((data:CalculateField[])=>{
          let dataCalculateField : CalculateField[] =[]
          dataCalculateField = data

          return dataCalculateField;
      })  
      );
    }

    public removeCalculateField(id) {
      return this.delete(`complex-columns/${id}/`)
        .pipe(map(res => {
        
          return res;
        }));
    }

    
    public _delete(id) {
      return this.delete(`advanced-rule-parameters/${id}/`)
        .pipe(map(res => {
        
          return res;
        }));
    }

  
    
}