import { Component, OnInit } from '@angular/core';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { CandleService } from 'src/app/core/sdk/http/candle.service';
import { Controles } from 'src/app/core/sdk/models/candle/controle';


@Component({
  selector: 'app-tableau-de-bord',
  templateUrl: './tableau-de-bord.component.html',
  styleUrls: ['./tableau-de-bord.component.scss']
})
export class TableauDeBordComponent implements OnInit{
  frequence : any[] = [
    {'value':'day','text':'Contrôles journaliers'},
    {'value':'week','text':'Contrôles hebdomadaires'},
    {'value':'month','text':'Contrôles mensuels'},

  ];
  controleList : Controles[] = [];
  freqCtl : any;
  resultNoData : boolean = false;
  loader : boolean = false

  code_module = "candle"; //page tiitle attribute
  name_module = "candle"; //page tiitle attribute
  title_page = "Tableau de bord"; //page tiitle attribute

  constructor(
    private controleService: CandleService,
    private ngxService: NgxUiLoaderService){}

  ngOnInit(): void {
    this.ngxService.start()
    this.freqCtl = 'day';
    this.getControles(this.freqCtl);
  }

  getControles(freq){
    this.loader = true
    this.controleService.getListAllControles_by_frequence(freq).subscribe(
      (data) => {
        if(data.length !== 0){
          this.loader =false
          this.controleList = data;
          this.resultNoData = false;
          this.ngxService.stop()
        }
        else{
          this.loader =false
          this.resultNoData = true;
          this.ngxService.stop()}
      },
      (err) => {
        this.loader =false
        this.resultNoData = true;
        this.ngxService.stop()}
    );
  }

  searchControl(){
    this.ngxService.start()
    this.getControles(this.freqCtl);
  }

}
