import { Injectable } from '@angular/core';
import {BaseService} from "./base.service";
import {HttpClient} from "@angular/common/http";
import {map} from "rxjs/operators";
import { Rule } from '../models/rule/rule';
import { BehaviorSubject, Observable } from 'rxjs';
import { ApiResponse } from '../models/api_response';
import { PropertyDetails } from '../models/dataSource/property_details';
import { PostRule } from '../models/rule/post_rule';
import { ConfigRule } from '../models/rule/params_confg_rule';



@Injectable({
  providedIn: 'root'
})
export class RuleService  extends BaseService{

  idRule$   = new BehaviorSubject<number>(0);

  constructor(public http: HttpClient) {
    super(http);
  }

  getIdRuleObs(){
    return this.idRule$.asObservable();
  }


  public _add(data:PostRule) {
    return this.create('rules/', data)
      .pipe(map(res => {
        return res;
      }));
  }


  public _update(data:PostRule) {
    return this.update(`rules/${data.rule_id}/`, data)
      .pipe(map(res => {
        return res;
      }));
  }

  public _delete(id) {
    return this.delete(`rules/${id}/`)
      .pipe(map(res => {
        return res;
      }));
  }



  findRuleByIdProductLine(idLineProduct:string) : Observable<Rule[]> {
    return this.getData(`product-lines/${idLineProduct}/rules`)
    .pipe(
      map((data: Rule[])=>{
        return data ;
   })
    );

  }

  findParmsRulesById(id:number){
    return this.getData(`rules/${id}/`)
    .pipe(
      map((data:ConfigRule)=>{
        return data ;
   })
    );
  }

  findPropertyDetails(idLineProduct):Observable<PropertyDetails[]>{
    return this.getData(`product-lines/${idLineProduct}/detail_property/`).pipe(
      map((data:ApiResponse<PropertyDetails>)=>{

        let data_property_details:PropertyDetails[] = data.results

        return data_property_details ;
   })
    )
  }


  
}
