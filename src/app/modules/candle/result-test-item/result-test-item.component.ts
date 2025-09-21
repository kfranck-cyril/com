import {  Component, Input } from '@angular/core';
import {  TestOutput, Stat } from 'src/app/core/sdk/models/candle/control-info.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-result-test-item',
  templateUrl: './result-test-item.component.html',
  styleUrls: ['./result-test-item.component.scss']
})
export class ResultTestItemComponent   {

  @Input()
  testOutput:TestOutput[] =[];
  @Input()
  testStats: Stat[] =[];
  @Input()
  testId:number ;
  @Input()
  testFail:boolean ;
  @Input()
  testName:string ;
  @Input()
  testDate:any ;




  constructor(private router:Router){

  }
  

  goToPageControlTest(id){
    const date = this.testDate.year+''+String(this.testDate.month).padStart(2, '0')+''+String(this.testDate.day).padStart(2, '0')
    this.router.navigate(['/candle/control-page-test/'+Number(id)+'/'+date])
  }




}
