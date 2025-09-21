import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DetailComponent } from './detail/detail.component';
import { IndicateursComponent } from './indicateurs/indicateurs.component';

const routes: Routes = [
  {
    path: 'dashboard',
    component: DetailComponent,  
  },
  {
    path: 'kpi',
    component: IndicateursComponent,  
  },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomologationRoutingModule { }
