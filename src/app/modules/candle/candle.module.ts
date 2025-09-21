import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableauDeBordComponent } from './tableau-de-bord/tableau-de-bord.component';
import { CandleRoutingModule } from './candle-routing.module';
import { ControlPageComponent } from './control-page/control-page.component';
import { GridControleItemComponent } from './grid-controle-item/grid-controle-item.component';
import { HighchartsChartModule } from 'highcharts-angular';
import { ChargementDeFichiersComponent } from './chargement-de-fichiers/chargement-de-fichiers.component';
import { FileUploadModule } from 'primeng/fileupload';
import { ToastModule } from 'primeng/toast';
import {NgbModule} from '@ng-bootstrap/ng-bootstrap';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ResultTestItemComponent } from './result-test-item/result-test-item.component';
import { RejouerControleComponent } from './rejouer-controle/rejouer-controle.component';
import { RejouerControleResultatsTestsComponent } from './rejouer-controle-resultats-tests/rejouer-controle-resultats-tests.component';
import { DialogModule } from 'primeng/dialog';
import { RejouerControlePageResultatsComponent } from './rejouer-controle-page-resultats/rejouer-controle-page-resultats.component';
import { ControlPageTestItemComponent } from './control-page-test-item/control-page-test-item.component';
import { RandomTitleModule } from '../random-title/random-title.module';
import { ManageControlesComponent } from './manage-controles/manage-controles.component';
import { TableModule } from 'primeng/table';
import { ManageControlesListComponent } from './manage-controles-list/manage-controles-list.component';
import { ManageControlesAddComponent } from './manage-controles-add/manage-controles-add.component';
import { ManageControlesUpdateComponent } from './manage-controles-update/manage-controles-update.component';
import { ManageTestsComponent } from './manage-tests/manage-tests.component';
import { ManageTestsListComponent } from './manage-tests-list/manage-tests-list.component';
import { ManageTestsAddComponent } from './manage-tests-add/manage-tests-add.component';
import { ManageTestsUpdateComponent } from './manage-tests-update/manage-tests-update.component';
import { RandomLoaderModule } from '../random-loader/random-loader.module';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { NgxUiLoaderModule } from 'ngx-ui-loader';

@NgModule({
  declarations: [
    TableauDeBordComponent,
    ControlPageComponent,
    ResultTestItemComponent ,
    GridControleItemComponent,
    ChargementDeFichiersComponent,

    GridControleItemComponent,
    ChargementDeFichiersComponent,
    RejouerControleComponent,
    RejouerControleResultatsTestsComponent,
    RejouerControlePageResultatsComponent,
    ControlPageTestItemComponent,
    ManageControlesComponent,
    ManageControlesListComponent,
    ManageControlesAddComponent,
    ManageControlesUpdateComponent,
    ManageTestsComponent,
    ManageTestsListComponent,
    ManageTestsAddComponent,
    ManageTestsUpdateComponent 
  ],
  imports: [
    CommonModule,
    CandleRoutingModule ,
    NgbModule,
    ReactiveFormsModule ,
    FormsModule,
    CandleRoutingModule,
    HighchartsChartModule,
    FileUploadModule,
    ToastModule,
    FormsModule,
    DialogModule,
    RandomTitleModule,
    TableModule,
    RandomLoaderModule,
    SweetAlert2Module.forRoot(),
    NgxUiLoaderModule
  ]
})
export class CandleModule { }
