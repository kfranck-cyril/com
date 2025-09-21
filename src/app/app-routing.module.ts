import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import {HomeComponent} from './modules/home/home.component';

import { BasicLayoutComponent } from './core/basic-layout/basic-layout.component';

const routes: Routes = [

  {
    path:"",
    component:BasicLayoutComponent,
   // canActivate:[AuthGuard],
    children :[
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      {
        path: 'home',
        component : HomeComponent
      },
      {
        path: 'data-source',
        loadChildren: () => import('./modules/datasource/datasource.module').then(m => m.DatasourceModule)
      }, 
      {
        path: 'line_product',
        loadChildren: () => import('./modules/line-product/line-product.module').then(m => m.LineProductModule)
      }, 
      {
        path: 'homologation',
        loadChildren: () => import('./modules/homologation/homologation.module').then(m => m.HomologationModule)
      }, 
      {
        path: 'homologation-dxc',
        loadChildren: () => import('./modules/homologation-dxc/homologation-dxc.module').then(m => m.HomologationDxcModule)
      },
      {
        path: 'administration',
        loadChildren: () => import('./modules/administration/administration.module').then(m => m.AdministrationModule)
      }, 
      {
        path: 'candle',
        loadChildren: () => import('./modules/candle/candle.module').then(m => m.CandleModule)
      }

    
    ] ,
  
  
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
