import { BrowserModule } from '@angular/platform-browser';
import {APP_INITIALIZER, CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import {CoreModule} from './core/core.module';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { HomeComponent } from './modules/home/home.component';
import { HttpClientModule} from '@angular/common/http';

import {FormsModule, ReactiveFormsModule} from "@angular/forms";


import {NgxPaginationModule} from "ngx-pagination";
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastsContainerComponent } from 'src/app/core/toast/toast-global.component';
import { initializer } from './core/utils/app-inits';
import { KeycloakAngularModule, KeycloakService } from 'keycloak-angular';
import { TooltipModule } from 'primeng/tooltip';
import { ToastModule } from 'primeng/toast';




@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    ToastsContainerComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    CoreModule,
    NgbModule,
    HttpClientModule,
    ReactiveFormsModule,
    NgxPaginationModule,
    KeycloakAngularModule,
    BrowserAnimationsModule,
    FormsModule,
    TooltipModule,
    ToastModule,
    // SharedModule,
  ],  schemas: [ CUSTOM_ELEMENTS_SCHEMA ],
  providers: [
   
   // { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptorService, multi: true },
  //  { provide: HTTP_INTERCEPTORS, useClass: HttpXsrfInterceptor, multi: true },
  
    {
      provide: APP_INITIALIZER,
      useFactory: initializer,
      deps: [KeycloakService],
      multi: true,
    },
  // { provide: HTTP_INTERCEPTORS, useClass: TokenInterceptor, multi: true },
    ],

  bootstrap: [AppComponent]
})
export class AppModule { }
