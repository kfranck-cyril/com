import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HierarchieComponent } from './hierarchie/hierarchie.component';
import { AdministrationRoutingModule } from './administration-routing.module';
import { TableListHierarchieComponent } from './table-list-hierarchie/table-list-hierarchie.component';
import { AddNewHierarchieComponent } from './add-new-hierarchie/add-new-hierarchie.component';



@NgModule({
  declarations: [
    HierarchieComponent,
    TableListHierarchieComponent,
    AddNewHierarchieComponent
  ],
  imports: [
    CommonModule,
    AdministrationRoutingModule
  ]
})
export class AdministrationModule { }
