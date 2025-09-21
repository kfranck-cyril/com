import { Injectable } from '@angular/core';
import {  Observable, BehaviorSubject } from 'rxjs';
import { Test } from '../models/candle/controle';

@Injectable({
  providedIn: 'root'
})
export class ManageTestService {
  private objetPartageSubject = new BehaviorSubject<Test>(new Test);

  partagerObjet(objet: any) {
    this.objetPartageSubject.next(objet);
  }

  obtenirObjetPartage(): Observable<Test> {
    return this.objetPartageSubject.asObservable();
  }
}
