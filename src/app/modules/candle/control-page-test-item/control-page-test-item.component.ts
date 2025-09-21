import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CandleService } from 'src/app/core/sdk/http/candle.service';
import * as fs from "file-saver";
import { Workbook } from 'exceljs';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { MessageService } from 'primeng/api';
import { saveAs } from "file-saver";


@Component({
  selector: 'app-control-page-test-item',
  templateUrl: './control-page-test-item.component.html',
  styleUrls: ['./control-page-test-item.component.scss'],
  providers: [MessageService]
})
export class ControlPageTestItemComponent {
dateTest: any;
testId: any;
testitem : any;
pageTotal : number = 10;
loader : boolean = false
visible : boolean = false

code_module = "candle"; //page tiitle attribute
  name_module = "Candle"; //page tiitle attribute
  title_page = ""; //page tiitle attribute
  ctrl_name =""

  fichiersTestList : any[] = [];
  fichierTest :any;
  fichierTestDetails :any;

constructor(private route: ActivatedRoute, private candleService: CandleService, private ngxService: NgxUiLoaderService,private messageService: MessageService){}


ngOnInit(): void {
  this.ngxService.start()
  this.fichierTest = 'all'
  this.testId = Number(this.route.snapshot.paramMap.get('id'))
  this.dateTest = Number(this.route.snapshot.paramMap.get('date'))
  this.getTestItem(this.testId,this.dateTest)
  this.getTestFiles(this.testId,this.dateTest)
}

getTestItem(id,date){
  this.candleService.getTest(id,date).subscribe(
    (data) => {this.testitem = data;

    this.title_page = this.testitem.test_name
    this.ctrl_name = this.testitem.controle_name
    this.ngxService.stop()
  },
    (err) => {
      console.log(err,'error')
      this.ngxService.stop()
    }
  );
}

getTestFiles(id,date){
  this.candleService.getTestFiles(id,date).subscribe(
    (data) => {this.fichiersTestList = data;
      this.ngxService.stop()
  },
    (err) => {
      console.log(err,'error')
      this.ngxService.stop()}
  );
}

getTestDetails(){
  this.ngxService.start()
   this.loader = true
  if(this.fichierTest !== 'all'){
    this.candleService.getTestFilesDetails(this.testId,this.dateTest,this.fichierTest).subscribe(
      (data) => {this.fichierTestDetails = data; 
        this.loader = false
        this.ngxService.stop()
    },
      (err) => {
        this.fichierTestDetails = '';
        console.log(err,'err')
        this.loader = false
        this.ngxService.stop()
      }
    );

  }
  else{
    this.fichierTestDetails = '';
    this.ngxService.stop()
  }

}

exportTestData(data){
  let workbook = new Workbook();
  let worksheet = workbook.addWorksheet(`${data.return_name}`);

  interface headerItem {
    header : string;
    key: string;
    width: number;
  }
  const header_columns : headerItem[] = [];
  data.return_headers.forEach(element => {
    const header : headerItem = {
      header: element.title,
      key: element.title,
      width: 20,
    }
    header_columns.push(header)
  });
  worksheet.columns = header_columns;

  data.return_datas.forEach(elem => {
    const prop = elem.value
    const propheader = data.return_headers
    const row = new Map<string, any>()

    for (let index = 0; index < prop.length; index++) {
      row.set(propheader[index].title, prop[index])
    }
    const obj = Object.fromEntries(row)
    worksheet.addRow(obj)
  });
  const file_name = data.return_name
  workbook.xlsx.writeBuffer().then((data) => {
    let blob = new Blob([data], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
    fs.saveAs(blob, `Controle_`+this.ctrl_name+`_`+this.title_page+`_`+this.dateTest+`_${file_name}.xlsx`);
  });



}

downloadTestData(item){
  this.ngxService.start()
  this.candleService.downloadTestFilesDetails(this.testId,this.dateTest,this.fichierTest).subscribe(
    (data:any) => {
      saveAs(data, item.return_name+'_'+this.dateTest+'.csv')
      this.ngxService.stop()
    }
  )
}

viewStats(){
  this.visible = true
}

}
