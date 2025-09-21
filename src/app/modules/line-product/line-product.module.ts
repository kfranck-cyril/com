import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LineProductRoutingModule } from './line-product-routing.module';


import {NgbModule , NgbNavModule} from '@ng-bootstrap/ng-bootstrap';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { QueryBuilderModule } from 'angular2-query-builder';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { ConfigurationRulesComponent } from './configuration-rules/configuration-rules.component';
import { LinkingDataSourceComponent } from './linking-data-source/linking-data-source.component';
import { TableLineProductComponent } from './table-line-product/table-line-product.component';
import { AddLineProductComponent } from './add-line-product/add-line-product.component';
import { UpdateLineProductComponent } from './update-line-product/update-line-product.component';
import { LineProductDataSourceComponent } from './line-product-data-source/line-product-data-source.component';
import { ListRulesComponent } from './list-rules/list-rules.component';
import { AddRulesComponent } from './add-rules/add-rules.component';
import { UpdateRulesComponent } from './update-rules/update-rules.component';
import { ConfigurationColumnsComponent } from './configuration-columns/configuration-columns.component';
import { DataFromDatabaseComponent } from './configuration-columns/data-from-database/data-from-database.component';
import { DataFromFileComponent } from './configuration-columns/data-from-file/data-from-file.component';
import { MultiSelectModule } from 'primeng/multiselect';
import { InputSwitchModule } from 'primeng/inputswitch';
import { CalculatedFieldComponent } from './calculated-field/calculated-field.component';
import { RandomTitleModule } from '../random-title/random-title.module';

@NgModule({
  declarations: [
    ConfigurationRulesComponent,
    LinkingDataSourceComponent,
    TableLineProductComponent,
    AddLineProductComponent,
    UpdateLineProductComponent,
    LineProductDataSourceComponent,
    ListRulesComponent,
    AddRulesComponent,
    UpdateRulesComponent,
    ConfigurationColumnsComponent,
    DataFromDatabaseComponent,
    DataFromFileComponent,
    CalculatedFieldComponent,
  ],
  imports: [
    AutoCompleteModule,
    CommonModule,
    LineProductRoutingModule , 
    NgbModule,
    NgbNavModule ,
    FormsModule,
    QueryBuilderModule,
    FormsModule ,
    ReactiveFormsModule,
    MultiSelectModule,
    SweetAlert2Module.forRoot() ,
    InputSwitchModule,
    RandomTitleModule
  ]

})
export class LineProductModule { }
