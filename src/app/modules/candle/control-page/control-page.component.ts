import {  Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CandleService } from 'src/app/core/sdk/http/candle.service';
import { ResultatsTest, RootControlInfo, Test } from 'src/app/core/sdk/models/candle/control-info.model';
import * as fs from "file-saver";
import { Workbook } from 'exceljs';
import { NgxUiLoaderService } from "ngx-ui-loader";

@Component({
  selector: 'app-control-page',
  templateUrl: './control-page.component.html',
  styleUrls: ['./control-page.component.scss']
})
export class ControlPageComponent implements OnInit  {


   model1;
   model2;
   model3;

   controlInfo:RootControlInfo[] = [] ;
   controlInfoStats:Test[] = []
   resultatTest:ResultatsTest[] =[];
   testControl ="";
   listTestsInfos : any;
   visibleListTests: boolean = false
   controleId : number
   loader: boolean = false
   datefilter : any

   code_module = "candle"; //page tiitle attribute
  name_module = "Candle"; //page tiitle attribute
  title_page = ""; //page tiitle attribute


   constructor(
    private route: ActivatedRoute,
    private candleService : CandleService,
    private ngxService: NgxUiLoaderService){

   }


   ngOnInit(): void {
    this.ngxService.start()
    this.controleId = Number(this.route.snapshot.paramMap.get('id'));
    const date = ''
    this.loadDataControlInfo(this.controleId,date);
   
  }

  filter(){
    this.ngxService.start()
    const date = this.model1.year+''+String(this.model1.month).padStart(2, '0')+''+String(this.model1.day).padStart(2, '0')
    this.datefilter = date
    console.log(date,'date')
    this.loadDataControlInfo(this.controleId,date)
  }

  loadDataControlInfo(id,date){
    this.loader = true
    this.candleService.getControle(id,date).subscribe(
      (resp:any)=>{
        this.controlInfo = resp ;  
        this.loader = false
        this.controlInfoStats = resp['statistiques']
        this.ngxService.stop()
      }
    )
   
  }


  translateFrequence(fr){
    let transl :string;
    if(fr === 'day'){transl = 'Jour';}
    switch (fr) {
      case 'day':
        transl = 'Jour';
        break;
      case 'week':
        transl = 'Hebdo';
        break;
      case 'month':
        transl = 'Mois';
        break;
      default:
        break;
    }

    return transl;

  }
 
  exportControle(){
    this.ngxService.start()
    let workbook = new Workbook();
    let stats : any[] =  this.controlInfoStats
    console.log(this.controlInfoStats,'this.controlInfoStats')
    interface headerItem {
      header : string;
      key: string;
      width: number;
    }
    let header_columns : headerItem[] = []
    const row = new Map<string, any>()

    stats.forEach(element => {
      let worksheet = workbook.addWorksheet(`${element.test_name}`);
      //worksheet.columns = []
      //console.log(element['stats'],'element.stats')
      header_columns = []
      element['stats'].forEach(el => {

        const header : headerItem = {
          header: el.TITLE,
          key: el.TITLE,
          width: 20,
        }
        header_columns.push(header)
        row.set(el.TITLE, el.VALUES)

      })
      worksheet.columns = header_columns
      const obj = Object.fromEntries(row)
      worksheet.addRow(obj) 
    })

    const file_name = this.controlInfo['controle_name']
    workbook.xlsx.writeBuffer().then((data) => {
      let blob = new Blob([data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      fs.saveAs(blob, `Controle_${file_name}_`+this.datefilter+`.xlsx`);
    });
    this.ngxService.stop()

  }



}
