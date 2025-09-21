// data.service.ts
import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';
import { Controles } from '../models/candle/controle';

@Injectable({
  providedIn: 'root'
})
export class ManageControleService {
  private objetPartageSubject = new BehaviorSubject<Controles>(new Controles);

  partagerObjet(objet: any) {
    this.objetPartageSubject.next(objet);
  }

  obtenirObjetPartage(): Observable<Controles> {
    return this.objetPartageSubject.asObservable();
  }
}
