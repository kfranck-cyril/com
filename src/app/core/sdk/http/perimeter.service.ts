


import { Injectable } from '@angular/core';
import {BaseService} from "./base.service";
import {HttpClient} from "@angular/common/http";
import {map} from "rxjs/operators";
import { Observable } from 'rxjs';
import { Product } from '../models/perimeter/product';



@Injectable({
  providedIn: 'root'
})
export class PerimeterService  extends BaseService{

  constructor(public http: HttpClient) {
    super(http);
  }


  
  getProduct() : Observable<Product[]> {
    return this.getData(`perimeters/products`)
    .pipe(
      map((data: Product[])=>{
        return data ;
   })
    );
  }
  

}



