import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-configuration-columns',
  templateUrl: './configuration-columns.component.html',
  styleUrls: ['./configuration-columns.component.scss']
})
export class ConfigurationColumnsComponent {


  current = 1; 
  isButtonInfo: boolean = false;
  @Output() nextCurrentStep = new EventEmitter<number>();




  updateViewDetailsConfigurationColumns(step: number){
    this.current = step;
  }

  toggleButtonClass() {
    this.isButtonInfo = !this.isButtonInfo;
  }

  goToTabCalculatedField() {
    this.nextCurrentStep.emit(4);
    }

}
