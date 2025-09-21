import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IndicateurComponent } from './indicateur/indicateur.component';
import { DashboardComponent } from './dashboard/dashboard.component';

const routes: Routes = [
  {
    path: 'dashboard',
    component: DashboardComponent,  
  },
  {
    path: 'indicateur',
    component: IndicateurComponent,  
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomologationDxcRoutingModule { }
