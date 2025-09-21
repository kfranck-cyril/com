import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BaseService } from './base.service';
import { BehaviorSubject, Observable, map, tap } from 'rxjs';
import { DataHomologationDossier, DataHomologationFrauders, DataHomologationGlobalPerfom } from '../models/homologation/super_frauders.model';


@Injectable({
  providedIn: 'root'
})
export class HomologationDashboardDxcService  extends BaseService{

  
  private homologationFraudersSubject=new BehaviorSubject<DataHomologationFrauders[]>([])//HomologationUser
  homologationFraudersObs$ = this.homologationFraudersSubject.asObservable()

  private totalSubject= new BehaviorSubject<number>(0)
  totalObs$ = this.totalSubject.asObservable()

  private performSubject= new BehaviorSubject<number>(0)
  performObs$ = this.performSubject.asObservable()


  private loaderSubject = new BehaviorSubject<boolean>(false)
  loaderObs$ = this.loaderSubject.asObservable()

  private homologationDossierSubject=new BehaviorSubject<DataHomologationDossier | undefined>(undefined)//HomologationUser
  homologationDossierObs$ = this.homologationDossierSubject.asObservable()

  private totalDossiersSubject= new BehaviorSubject<number>(0)
  totalDossiersObs$ = this.totalDossiersSubject.asObservable()

  private dossiersValidesSubject= new BehaviorSubject<number>(0)
  dossiersValidesObs$ = this.dossiersValidesSubject.asObservable()

  private dossiersInvalidesSubject= new BehaviorSubject<number>(0)
  dossiersInvalidesObs$ = this.dossiersInvalidesSubject.asObservable()

  private globalPerformSubject= new BehaviorSubject<DataHomologationGlobalPerfom | undefined>(undefined)
  globalPerformObs$ = this.globalPerformSubject.asObservable()


  constructor(public http: HttpClient) {super(http);}
  
  findAllHomologationFrauders(startDate, endDate, pageSize, page, search): Observable<{homologationFrauders:DataHomologationFrauders[], perform: number, total:number}>{//HomologationUser
  return this.getData(`homologation/dxc/top-frauders/?start_date=${startDate}&end_date=${endDate}&page=${page}&search=${search}&page_size=${pageSize}`).
    pipe(
      tap(()=>{
        this.loaderSubject.next(true)
      }),
      map(  
        (resp:any)=>{
          
          console.log("resp frauder service =>", resp); 
          let homologationFraudersFromApi:DataHomologationFrauders[] =[]//HomologationUser 
          let total : number = resp.total_size
          let perform : number = resp.perform
          homologationFraudersFromApi =resp.datas

          return {
            homologationFrauders: homologationFraudersFromApi,
            perform: perform,
            total:total
          }
        }
      ), tap(
        (resp)=> {
          this.homologationFraudersSubject.next(resp.homologationFrauders)
          this.totalSubject.next(resp.total)
          this.performSubject.next(resp.perform)
          this.loaderSubject.next(false)
        }
      )
    )
  }










  findAllHomologationDossier(startDate, endDate): Observable<DataHomologationDossier>{
    return this.getData(`homologation/dxc/dossier-counts/?start_date=${startDate}&end_date=${endDate}`).
      pipe(
        map(  
          (resp:any)=>{
            
            let homologationDossier:DataHomologationDossier = {total_dossiers:0 ,dossiers_valides :0 , dossiers_invalides:0 }
             homologationDossier.total_dossiers = resp.total_dossiers
             homologationDossier.dossiers_valides = resp.dossiers_valides
             homologationDossier.dossiers_invalides = resp.dossiers_invalides
            console.log("homologationDossier service =>", homologationDossier);  
  
            return homologationDossier 
          }
        ), tap(
          (resp)=> {
            this.homologationDossierSubject.next(resp)
            // this.totalDossiersSubject.next(resp.total_dossiers)
            // this.dossiersValidesSubject.next(resp.dossiers_valides)
            // this.dossiersInvalidesSubject.next(resp.dossiers_invalides)
          }
        )
      )
    }



    // http://10.242.33.221:32021/homologation/dxc/global_perform/
    findAllHomologationGlobalPerform(startDate, endDate): Observable<DataHomologationGlobalPerfom>{
      return this.getData(`homologation/dxc/global_perform/?start_date=${startDate}&end_date=${endDate}`).
        pipe(
          map(  
            (resp:DataHomologationGlobalPerfom)=>{
              
              
              let globalPerform = resp
              console.log("global_perform service =>", globalPerform);  
    
              return globalPerform ;
            }
          ), tap(
            (resp)=> {
              this.globalPerformSubject.next(resp)
            }
          )
        )
    }
}
