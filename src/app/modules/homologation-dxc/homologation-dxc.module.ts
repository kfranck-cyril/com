import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';


import {NgbModule} from '@ng-bootstrap/ng-bootstrap';
import { FormsModule ,ReactiveFormsModule} from '@angular/forms';
import { ToastModule } from 'primeng/toast';
import { TableModule } from 'primeng/table';

import { HighchartsChartModule } from 'highcharts-angular';
import { RandomTitleModule } from '../random-title/random-title.module';

import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { MessagesModule } from 'primeng/messages';

import { RandomLoaderModule } from '../random-loader/random-loader.module';
import { HomologationDxcRoutingModule } from './homologation-dxc-routing.module';

import { ConfirmComponent } from './confirm/ConfirmComponent';
import { IndicateurComponent } from './indicateur/indicateur.component';
import { DashboardComponent } from './dashboard/dashboard.component'; 
import { CalendarModule } from 'primeng/calendar';
import { TableDataComponent } from './dashboard/table-data/table-data.component';
import { DetailComponent } from './dashboard/detail/detail.component';
import { ImageModule } from 'primeng/image';
import { ImageViewerModule } from "ngx-image-viewer"
import { TooltipModule } from 'primeng/tooltip';


@NgModule({
  declarations: [
    ConfirmComponent,
    IndicateurComponent,
    DashboardComponent,
    TableDataComponent,
    DetailComponent
  ],
  imports: [
    CommonModule,
  HomologationDxcRoutingModule,
    NgbModule ,
    FormsModule ,
    CalendarModule,
    TableModule,
    ToastModule ,
    ImageModule,
    ImageViewerModule.forRoot(),
    ReactiveFormsModule,
    HighchartsChartModule,
    RandomTitleModule ,
    ConfirmDialogModule ,
    TooltipModule,
    MessagesModule,
    RandomLoaderModule  
    
  ] ,
  providers:[
  ]
})
export class HomologationDxcModule { }
