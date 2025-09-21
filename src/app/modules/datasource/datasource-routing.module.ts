import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { DatasourceComponent } from './datasource.component';
import { AddComponent } from './add/add.component';
import { EnrichmentComponent } from './enrichment/enrichment.component';
import { EditComponent } from './edit/edit.component';
import { ListComponent } from './list/list.component';



const routes: Routes = [

  {
    path: '',
    component: DatasourceComponent,
    children: [
      { path: '', redirectTo: 'list', pathMatch: 'full' },
      { path: 'list', component: ListComponent },
      { path: 'add', component: AddComponent },
      { path: 'edit', component: EditComponent },
      { path: 'enrichment', component: EnrichmentComponent },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DatasourceRoutingModule { }
