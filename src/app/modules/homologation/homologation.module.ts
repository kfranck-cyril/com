import { NgModule } from '@angular/core';
import { CommonModule , DecimalPipe } from '@angular/common';

import { HomologationRoutingModule } from './homologation-routing.module';
import {NgbModule} from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';
import { FormatPhoneNumberDirective } from 'src/app/core/sdk/pipes/format-phone-number.pipe';
import { ToastModule } from 'primeng/toast';

import { HighchartsChartModule } from 'highcharts-angular';
import { RandomTitleModule } from '../random-title/random-title.module';
import { DetailComponent } from './detail/detail.component';
import { ConfirmComponent } from './confirm/confirm.component';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { MessagesModule } from 'primeng/messages';
import { IndicateursComponent } from './indicateurs/indicateurs.component';
import { RandomLoaderModule } from '../random-loader/random-loader.module';
@NgModule({
  declarations: [
    FormatPhoneNumberDirective,
    DetailComponent,
    ConfirmComponent,
    IndicateursComponent
  ],
  imports: [
    CommonModule,
    HomologationRoutingModule ,
    NgbModule ,
    FormsModule ,
    ToastModule ,
    HighchartsChartModule,
    RandomTitleModule ,
    ConfirmDialogModule ,
    MessagesModule,
    RandomLoaderModule  
    
  ] ,
  providers:[
    DecimalPipe
  ]
})
export class HomologationModule { }
