import { AfterViewInit, Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ConfigurationColumnService } from 'src/app/core/sdk/http/configuration_column.service';
import { LineProductService } from 'src/app/core/sdk/http/line_product.service';
import { RuleService } from 'src/app/core/sdk/http/rule.service';
import { UserService } from 'src/app/core/sdk/http/user.service';
import { ConfigColumn, ParamsConfigColumn } from 'src/app/core/sdk/models/column-parameter/config_column_parameter';
import { PropertyDetails } from 'src/app/core/sdk/models/dataSource/property_details';
import { ToastService } from 'src/app/core/toast/toast.service';
import * as XLSX from 'xlsx';
@Component({
  selector: 'app-data-from-file',
  templateUrl: './data-from-file.component.html',
  styleUrls: ['./data-from-file.component.scss']
})
export class DataFromFileComponent implements   AfterViewInit {


  error ="";
formFromFile: FormGroup;
selectPropertyDetails: PropertyDetails[] = [];
loaderDataFromFile:boolean = false ;
selectedFile: File;
type_columns = ["select","radio"]
dataFromFichiers : ConfigColumn[] = []
valuesFromFile =[];
productLineNumber:number;
loaderSelectPropertyDetails:boolean = false;


  constructor(public userService: UserService ,   public toastService: ToastService,private configurationColumnService : ConfigurationColumnService ,private ruleService: RuleService,   private formBuilder: FormBuilder , private lineProductService : LineProductService ){

    this.formFromFile = this.formBuilder.group({
      col_parametrable: new FormControl('', [Validators.required]),
      type_colonne:new FormControl('', [Validators.required]),
      fichier: new FormControl('', [Validators.required]),

    });
  }


  ngAfterViewInit(): void {

    this.lineProductService.getLineProductObs().subscribe((resp)=>{

      this.productLineNumber = parseInt(resp.id)  ;
 
      this.loadPropertyDetails(resp.id) 
      this.findInfosColumnConfigFromFichierByIdLineProduct("file",resp.id)
      
})
   
  }

  onSubmitFromFile() {

    let values = this.transformArrayToString(this.valuesFromFile)

 
   let params: ParamsConfigColumn= {
       colone_parametrable: this.formFromFile.value.col_parametrable,
       type_column: this.formFromFile.value.type_colonne,
     
       valeurs:values
   }
 
     let postData : ConfigColumn = {
       product_line :this.productLineNumber,
       source_type : "file",
        params : params 
     }

     this.loaderDataFromFile= true ;

     this.configurationColumnService._add(postData).subscribe(
        (resp)=>{
  
          this.findInfosColumnConfigFromDataFileByIdLineProduct("file",this.productLineNumber)
  
          this.toastService.show(
            `Item ajouté avec succes`,
            { classname: 'border border-success fw-bold', delay: 1000 }
          );
          this.loaderDataFromFile= false ;
        },
        (err)=>{
  
          this.loaderDataFromFile= false ;
          this.error =
          "Désolé ! L'opération demandée n'a pas été effectuée correctement, veuillez réessayer plus tard";
  
        }
      )
        

  }

  findInfosColumnConfigFromDataFileByIdLineProduct(typeBD , id){
    this.dataFromFichiers = []
   this.configurationColumnService.getInfosColumnConfigFromByIdLineProduct(typeBD,id)
   .subscribe((res)=>{
   this.dataFromFichiers = res ;
   })

 }

  loadPropertyDetails(id) {
    this.loaderSelectPropertyDetails= true ;
    this.selectPropertyDetails =[] ;
    this.ruleService
      .findPropertyDetails(id)
      .subscribe((res) => {
        this.selectPropertyDetails = res;
        this.loaderSelectPropertyDetails= false ;
      });
  }


  findInfosColumnConfigFromFichierByIdLineProduct(typeBD ,id){

    this.configurationColumnService.getInfosColumnConfigFromByIdLineProduct(typeBD, id).
    subscribe((res)=>{
this.dataFromFichiers = res ; 
    })

  }

  onFileSelected(event: any) {
    let workBook = null;
    let jsonData = null;
    let file=null;
    file=event.target.files[0];
    const reader = new FileReader();
  reader.readAsBinaryString(file)
  reader.onload = (event) => {
    const data = reader.result;
    workBook = XLSX.read(data, { type: 'binary' });
    jsonData = workBook.SheetNames.reduce((initial, name) => {
      const sheet = workBook.Sheets[name];
      initial[name] = XLSX.utils.sheet_to_json(sheet);
      return initial;
    }, {})
    
    this.buildValuesFromFile(jsonData['liste'])

  };
  }

  onRemoveConfigDataSource(id){

    this.loaderDataFromFile = true ;

    this.configurationColumnService._delete(id).subscribe
    (
      (resp)=>{
        this.findInfosColumnConfigFromFichierByIdLineProduct("file", this.productLineNumber)
        this.toastService.show(
          `Item supprimé avec succes`,
          { classname: 'border border-success fw-bold', delay: 1000 }
        );
        this.loaderDataFromFile = false ;
      },
      (err)=>{
        this.loaderDataFromFile = false ;
      }
    )

  }

  buildValuesFromFile(data:any[]){

    data.forEach(el=> {
     return  this.valuesFromFile.push(el.valeurs)
    })


  }

  transformArrayToString(columns) {
    
    return columns.join(';');
  }

}
