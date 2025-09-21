import { Injectable } from "@angular/core";

import { BaseService } from "./base.service";


import { Observable , map } from "rxjs";
import { ResultatsRejeuControle, RootControlInfo } from "../models/candle/control-info.model";
import { HttpClient, HttpHeaders, HttpResponse } from "@angular/common/http";
import { Control, Controles, Test, test } from "../models/candle/controle";
import { ListeTypeFichierByControle } from "../models/candle/type_fichier_by_controle";
import { environment } from "src/environments/environment";


@Injectable({ providedIn: 'root' })
export class CandleService extends BaseService {

    private headers: HttpHeaders;
    apiUrl = environment.serverUrl;


    constructor(public http: HttpClient) {
        super(http);
        this.headers = new HttpHeaders({
            'Content-Type': 'application/json'
          });
    }


    findControlInfo(){
        return this.http.get(`./assets/data/controle_info.json`)
        .pipe(
          map((data:RootControlInfo[] )=>{
         return data;
        })
        );
    }
        getListControles():Observable<Controles[]>{
            return this.http.get<Controles[]>(`./assets/data/controle_list.json`);

        }

        getListAllControles_by_frequence(frequence):Observable<Controles[]>{
            return this.http.get<Controles[]>( this.apiUrl+`/candelcontrole/?controle_name=&frequence=${frequence}&detail=true`);
        }

        getListTests_by_controle(controle):any{
            return this.http.get<any>(this.apiUrl+`/candeltest/?controle=${controle}`);
        }

        getListAllTests():any{
            return this.http.get<any>(this.apiUrl+`/candeltest/`);
        }

        getListAllControles():Observable<Controles[]>{
            return this.http.get<Controles[]>(this.apiUrl+`/candelcontrole/?detail=true`);
        }

        getControle(id,date):Observable<RootControlInfo[]>{
            if(date){
                return this.http.get<RootControlInfo[]>(this.apiUrl+`/candelcontrole/${id}/?date=${date}`);
            }else{
                return this.http.get<RootControlInfo[]>(this.apiUrl+`/candelcontrole/${id}`);
            }

        }

        getTest(id,date):Observable<RootControlInfo[]>{
            return this.http.get<RootControlInfo[]>(this.apiUrl+`/candeltest/${id}/?date=${date}`);
        }

        getTestFiles(id,date):Observable<RootControlInfo[]>{
            return this.http.get<RootControlInfo[]>(this.apiUrl+`/candeltest/${id}/files/?date=${date}`);
        }

        getTestFilesDetails(id,date,file):Observable<RootControlInfo[]>{
            return this.http.get<RootControlInfo[]>(this.apiUrl+`/candeltest/${id}/files/?date=${date}&file_name=${file}&download=false`);
        }

        downloadTestFilesDetails(id,date,file){
            return this.http.get(this.apiUrl+`/candeltest/${id}/files/?date=${date}&file_name=${file}&download=true`,{ responseType: 'blob' });
        }


        /*****manage controles et tests****/

        addControle(controle : Control ){
            const ctrl = {
                "controle_name": controle.controle_name,
                "reference": controle.reference,
                "description": controle.description,
                "frequence": controle.frequence
            }
            return this.http.post<any>(this.apiUrl+"/candelcontrole/",ctrl,{ headers: this.headers });
        }

        updateControle(controle : Controles ){
            const ctrl = {
                "controle_name": controle.controle_name,
                "reference": controle.reference,
                "description": controle.description,
                "frequence": controle.frequence
            }
            return this.http.put<any>(this.apiUrl+`/candelcontrole/${controle.controle_id}/`,ctrl,{ headers: this.headers });
        }

        deleteControle(id) {
            return this.http.delete(this.apiUrl+`/candelcontrole/${id}/`)
              .pipe(map(res => {
                return res;
              }));
          }

        addTest(test : test){
            const tt = {
                "test_name": test.test_name,
                "controle": test.controle,
                "description":test.description
            }
            return this.http.post<any>(this.apiUrl+"/candeltest/",tt,{ headers: this.headers });
        }

        updateTest(test : Test){
            const tt = {
                "test_name": test.test_name,
                "controle": test.controle,
                "description":test.controle
            }
            return this.http.put<any>(this.apiUrl+`/candeltest/${test.id}/`,tt,{ headers: this.headers });
        }

        deleteTest(id) {
            return this.http.delete(this.apiUrl+`/candeltest/${id}/`)
              .pipe(map(res => {
                return res;
              }));
          }

        /******************/

        getListControlesTestItem():Observable<any[]>{
            return this.http.get<any[]>(`./assets/data/controle_test_info.json`);

        }


    getListTypeFichiers_By_Controle():Observable<ListeTypeFichierByControle[]>{
        return this.http.get<ListeTypeFichierByControle[]>(`./assets/data/controle_list_type_fichiers.json`);
    }

    getRejeu():Observable<ResultatsRejeuControle[]>{
        return this.http.get<ResultatsRejeuControle[]>(`./assets/data/controle_rejeu_resultats.json`);

    }

}
