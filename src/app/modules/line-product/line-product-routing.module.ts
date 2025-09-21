import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LinkingDataSourceComponent } from './linking-data-source/linking-data-source.component';
import { ConfigurationRulesComponent } from './configuration-rules/configuration-rules.component';

const routes: Routes = [
  {
    path: '',
    component: LinkingDataSourceComponent,  
  },
  {
    path: 'linking-data-source',
    component: LinkingDataSourceComponent,  
  },
  {
    path: 'configuration-rules',
    component: ConfigurationRulesComponent,  
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LineProductRoutingModule { }
