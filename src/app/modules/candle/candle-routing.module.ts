import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TableauDeBordComponent } from './tableau-de-bord/tableau-de-bord.component';
import { ControlPageComponent } from './control-page/control-page.component';
import { ChargementDeFichiersComponent } from './chargement-de-fichiers/chargement-de-fichiers.component';
import { RejouerControleComponent } from './rejouer-controle/rejouer-controle.component';
import { RejouerControlePageResultatsComponent } from './rejouer-controle-page-resultats/rejouer-controle-page-resultats.component';
import { ControlPageTestItemComponent } from './control-page-test-item/control-page-test-item.component';
import { ManageControlesComponent } from './manage-controles/manage-controles.component';
import { ManageTestsComponent } from './manage-tests/manage-tests.component';

const routes: Routes = [
    {
        path: 'dashboard',
        component: TableauDeBordComponent, 
      },
      {
        path: 'control-page/:id',
        component: ControlPageComponent,  
},
{
  path: 'control-page-test/:id/:date',
  component: ControlPageTestItemComponent,  
},
{
        path: 'upload-files',
        component: ChargementDeFichiersComponent, 
      },
      {
        path: 'rejouer-controle',
        component: RejouerControleComponent,  
      },
      {
        path: 'rejeu-controle/:id',
        component: RejouerControlePageResultatsComponent,  
      },
      {
        path: 'manage-controles',
        component: ManageControlesComponent,  
      },
      {
        path: 'manage-tests',
        component: ManageTestsComponent,  
      }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CandleRoutingModule { }
