import { Component, OnInit } from '@angular/core';
import {  Router } from '@angular/router';
import { CandleService } from 'src/app/core/sdk/http/candle.service';
import { ResultatsRejeuControle } from 'src/app/core/sdk/models/candle/control-info.model';

@Component({
  selector: 'app-rejouer-controle-page-resultats',
  templateUrl: './rejouer-controle-page-resultats.component.html',
  styleUrls: ['./rejouer-controle-page-resultats.component.scss']
})
export class RejouerControlePageResultatsComponent implements OnInit {

  resultatsRejeu : ResultatsRejeuControle[] = [];

  code_module = "candle"; //page tiitle attribute
  name_module = "Candle"; //page tiitle attribute
  title_page = "Comparer les jeux de données"; //page tiitle attribute
  
  constructor(

    private router: Router,
    private rejeuService : CandleService){

  }
  ngOnInit(): void {

    this.getRejeuDetails();
  }

  getRejeuDetails(){
    this.rejeuService.getRejeu().subscribe(
      (data) => {data.map((data: ResultatsRejeuControle) => this.resultatsRejeu.push(data));},
      (err) => {}
    );
  }

  back_to_rejeu(){
    this.router.navigate(['/candle/rejouer-controle']);
  }



  check_values(old_value,new_value){

    if( Number(old_value) === Number(new_value) ){
        return ''
    }

  }

}
