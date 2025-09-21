import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HierarchieComponent } from './hierarchie/hierarchie.component';

const routes: Routes = [
    {
        path: 'hierarchie',
        component: HierarchieComponent,  
      },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdministrationRoutingModule { }
