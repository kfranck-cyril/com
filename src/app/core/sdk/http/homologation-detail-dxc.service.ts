import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BaseService } from './base.service';
import { BehaviorSubject, Observable, catchError, map, tap, throwError } from 'rxjs';
import { HomologationUserDxc } from '../models/homologation/homogation_result.model';
import { MessagesService } from '../../messages/messages.service';
import { GetFileUlsModel } from '../models/homologation/get_file_urls.model';

@Injectable({
  providedIn: 'root'
})
export class HomologationDetailDxcService  extends BaseService{

  
  private homologationUsersSubject=new BehaviorSubject<HomologationUserDxc[]>([])//HomologationUser
  homologationUserObs$ = this.homologationUsersSubject.asObservable()

  private totalSubject= new BehaviorSubject<number>(0)
  totalObs$ = this.totalSubject.asObservable()

  private performSubject= new BehaviorSubject<number>(0)
  performObs$ = this.performSubject.asObservable()


  private loaderSubject = new BehaviorSubject<boolean>(false)
  loaderObs$ = this.loaderSubject.asObservable()

  private fileUrlsSubject=new BehaviorSubject<GetFileUlsModel>(null)//HomologationUser
  fileUrlsObs$ = this.fileUrlsSubject.asObservable()


  constructor(public http: HttpClient , private messagesService : MessagesService) {super(http);}
  
  findAllHomologationDetail(startDate, endDate, search, page, compliant): Observable<{homologationUsers:HomologationUserDxc[], perform: number, total:number}>{//HomologationUser
  return this.getData(`homologation/dxc/details/?start_date=${startDate}&end_date=${endDate}&search=${search}&page=${page}&compliant=${compliant}`).
    pipe(
      tap(()=>{
        this.loaderSubject.next(true)
      }),
      map( 
        (resp:any)=>{
          
          let homologationUsersFromApi:HomologationUserDxc[] =[]//HomologationUser 
          let total : number = parseInt(resp.total_size)
          let perform : number = resp.perform
          homologationUsersFromApi =resp.datas
          console.log("homologationUsersFromApi service =>", homologationUsersFromApi);  

          return {
            homologationUsers: homologationUsersFromApi,
            perform: perform,
            total:total
          }
        }
      ), tap(
        (resp)=> {
          this.homologationUsersSubject.next(resp.homologationUsers)
          this.totalSubject.next(resp.total)
          this.performSubject.next(resp.perform)
          this.loaderSubject.next(false)
        }
      )
    )
  }


  findFileurls(res_id): Observable<{fileurls:GetFileUlsModel}>{//HomologationUser
    return this.getData(`homologation/get-file-urls/${res_id}/`).
      pipe(
     
        map(
          (resp:any)=>{
            console.log("resp findFileurls =>", resp);
            
            return resp
          }
        ), tap(
          (resp)=> {
            this.fileUrlsSubject.next(resp)
          }
        )
      )
    }
    
  public _updateData({is_verified, res_id , commentaire}) {
    return this.create(`homologation/dxc/validation/${res_id}/`, {is_verified, commentaire})
      .pipe(map(res => {
        return res;
      }) ,
    
      catchError(err => {

        let message: string;

        if (err instanceof Error) {
            // Erreur lancée explicitement par le code
            message = err.message;
        } else if (err.error === false) {
            // Gestion d'erreurs spécifiques de l'API
            message = err.message;
        } 
  
        else if (err.status !== 200 || err.status !== 400 ) {
            // Erreur HTTP
            message = "Désolé ! L'opération demandée n'a pas été effectuée correctement, veuillez réessayer plus tard.";
        } else {
            // Erreur générique
            message = "Une erreur inconnue s'est produite.";
        }

        this.messagesService.showErrors(message);
        return throwError(err);
    }),
  );
  }
}
