import { Injectable } from "@angular/core";
import { BaseService } from "./base.service";
import { HttpClient } from "@angular/common/http";
import {  RootFileDetail } from "../models/dataSource/data_source_file";
import { map } from "rxjs";






@Injectable({ providedIn: 'root' })
export class DataSourceFileService extends BaseService {


    constructor(public http: HttpClient) {
        super(http);
    }


    public getFileDetail(fileDetail : any){

        return this.create('get-file-detail/', fileDetail)
        .pipe(map((res:RootFileDetail)  => {
          return res;
        }));

    }


    public importFile(importFile :any){
        return this.create('import-file/', importFile)
        .pipe(map((res:any)  => {
          return res;
        }));
    }

}