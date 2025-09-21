import { Component, Input, OnInit } from '@angular/core';
import { TestOutput } from 'src/app/core/sdk/models/candle/control-info.model';

@Component({
  selector: 'app-rejouer-controle-resultats-tests',
  templateUrl: './rejouer-controle-resultats-tests.component.html',
  styleUrls: ['./rejouer-controle-resultats-tests.component.scss']
})
export class RejouerControleResultatsTestsComponent {
  controletestsearch : any;

  @Input()
  resultatTests : TestOutput[] = [];
  


  get filteredItems() {
    return this.resultatTests.filter(item =>
      item.label.toLowerCase().includes(this.controletestsearch.toLowerCase())
    );
  }

}
