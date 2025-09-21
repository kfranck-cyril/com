/*import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor } from '@angular/common/http';
import {BehaviorSubject, Observable, throwError} from 'rxjs';
import { catchError } from 'rxjs/operators';
import {ActivatedRoute, Router} from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class ErrorInterceptorService implements HttpInterceptor {

  constructor(private authenticationService: AuthentificationService, private router: Router ) { }
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(request).pipe(catchError(err => {
      if (err.status === 401 && !err.url.includes('login')){
        // auto logout if 401 response returned from api
        localStorage.removeItem('connectedUser');
        this.authenticationService.currentUserSubject.next(null);
        //location.reload(true);
      } else if (err.status === 0) {
        this.router.navigate(['login']);
      } else if(err.status === 500 || err.status === 503) {
        this.router.navigate(['error']);
      } else {
        const error = err.error || err.statusText;
        return throwError(error);
      }
    }));
  }}

  */
