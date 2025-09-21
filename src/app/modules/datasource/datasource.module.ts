import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DatasourceRoutingModule } from './datasource-routing.module';

import { DatasourceComponent } from './datasource.component';
import {NgbModule, NgbTypeaheadModule} from '@ng-bootstrap/ng-bootstrap';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';


import { AutoCompleteModule } from 'primeng/autocomplete';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { EditComponent } from './edit/edit.component';
import { EnrichmentComponent } from './enrichment/enrichment.component';
import { ListComponent } from './list/list.component';
import { AddComponent } from './add/add.component';
import { RandomTitleModule } from '../random-title/random-title.module';


@NgModule({
  declarations: [
     ListComponent ,
     DatasourceComponent,
     EditComponent,
     AddComponent ,
     EnrichmentComponent 
  ],
  imports: [
    AutoCompleteModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    DatasourceRoutingModule ,
    NgbModule ,
    NgbTypeaheadModule,
    RandomTitleModule,
    SweetAlert2Module.forRoot()
  ]
})
export class DatasourceModule { }
