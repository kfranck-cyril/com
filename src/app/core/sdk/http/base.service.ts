import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
@Injectable({
  providedIn: 'root'
})
export class BaseService {
  apiUrl = environment.serverUrl;
  


  constructor(public http: HttpClient) {
   
  }
  getData(route: string) {
    return this.http.get(this.createCompleteRoute(route, this.apiUrl));
  }

  getDataWithParams(route: string, body) {
    return this.http.get(this.createCompleteRoute(route, this.apiUrl),{
      params: {
        filter: JSON.stringify(body)
      }
    });
  }

  create(route: string, body) {
    return this.http.post(this.createCompleteRoute(route,this.apiUrl), body);
  }

  update(route: string, body) {
    return this.http.put(this.createCompleteRoute(route, this.apiUrl), body);
  }

  patch(route: string, body){
    return this.http.patch(this.createCompleteRoute(route, this.apiUrl), body);
  }

  delete(route: string) {
    return this.http.delete(this.createCompleteRoute(route, this.apiUrl));
  }
  public createCompleteRoute = (route: string, envAddress: string) => {
    return `${envAddress}/${route}`;
  }

  public getCompleteRoute = (route: string) => {
    return `${this.apiUrl}/${route}`;
  }

  formatDate(date){
    return date.day +''+ date.month +''+ date.year;
  }
  dashDate(date){
    return date.day +'-'+ date.month +'-'+ date.year;
  }
  slashDate(date){
    return date.day +'/'+ date.month +'/'+ date.year;
  }

}
