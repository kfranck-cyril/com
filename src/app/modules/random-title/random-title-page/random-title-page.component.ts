import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-random-title-page',
  templateUrl: './random-title-page.component.html',
  styleUrls: ['./random-title-page.component.scss']
})
export class RandomTitlePageComponent {
  @Input()
  code_module:string ;
  @Input()
  name_module:string ;
  @Input()
  title_page:string ;






}
