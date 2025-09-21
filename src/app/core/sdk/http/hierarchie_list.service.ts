import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { HierarchieList } from "../models/hierarchie-list";


@Injectable({
    providedIn: 'root'
  })
export class HierarchieListService{

    api_root:string="localhost";

    constructor(private http: HttpClient){}

    getAllHierarchie():Observable<HierarchieList[]>{
        return this.http.get<HierarchieList[]>(`./assets/data/hierarchie_liste.json`);
    }

}