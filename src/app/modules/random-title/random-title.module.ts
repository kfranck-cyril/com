import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RandomTitlePageComponent } from './random-title-page/random-title-page.component';



@NgModule({
  declarations: [
    RandomTitlePageComponent
  ],
  imports: [
    CommonModule
  ],
  exports:[
    RandomTitlePageComponent
  ]
})
export class RandomTitleModule { }
