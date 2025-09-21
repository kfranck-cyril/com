import { AfterViewInit, Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ConfigurationColumnService } from 'src/app/core/sdk/http/configuration_column.service';
import { DataSourceResultService } from 'src/app/core/sdk/http/data_source_params.service';
import { LineProductService } from 'src/app/core/sdk/http/line_product.service';
import { RuleService } from 'src/app/core/sdk/http/rule.service';
import { UserService } from 'src/app/core/sdk/http/user.service';
import { ConfigColumn, ParamsConfigColumn } from 'src/app/core/sdk/models/column-parameter/config_column_parameter';
import { DataSourceResult } from 'src/app/core/sdk/models/dataSource/data_source_result';
import { PropertyDetails } from 'src/app/core/sdk/models/dataSource/property_details';
import { TableModel } from 'src/app/core/sdk/models/table/table';
import { ToastService } from 'src/app/core/toast/toast.service';


interface SelectField {
  label: string
}

@Component({
  selector: 'app-data-from-database',
  templateUrl: './data-from-database.component.html',
  styleUrls: ['./data-from-database.component.scss']
})
export class DataFromDatabaseComponent  implements OnInit , AfterViewInit{

  formFromDatabase: FormGroup;
  productLineNumber:number;
  error=""
  selectPropertyDetails: PropertyDetails[] = [];
  type_columns = ["select","radio"]
  dataSourceResults: DataSourceResult<string>[] = [];
  dataSourceTables: TableModel[] = [];
  loaderDataFromDatabase : boolean;
  tableFieldPrimary: SelectField[] = [];
  dataFromDataBases : ConfigColumn[]=[];
  colonneFields : string[] = []
  colonneValueFields : SelectField[] = []
  loaderSelectPropertyDetails:boolean = false;
  loaderDataSourceWithParams:boolean = false;
  loaderDataSourceSelected:boolean = false 
  loaderTableSelected : boolean= false ;
  loaderColonneSelected : boolean = false ;
  loaderPostAddFromDataBase:boolean = false ;

  constructor(public userService: UserService ,public toastService: ToastService,private configurationColumnService : ConfigurationColumnService, public dataSourceResultService: DataSourceResultService, private formBuilder: FormBuilder , private lineProductService : LineProductService , private ruleService : RuleService){
    this.formFromDatabase = this.formBuilder.group({
      col_parametrable: new FormControl('', [Validators.required]),
      type_colonne: new FormControl('', [Validators.required]),
      connexion_name: new FormControl('', [Validators.required]),
      source_table: new FormControl('', [Validators.required]),
    colonne_source : new FormControl('', [Validators.required]),
      selected_value: new FormControl('', [Validators.required]),

    });
  }
  ngAfterViewInit(): void {
     this.lineProductService.getLineProductObs().subscribe((resp)=>{
      this.productLineNumber = parseInt(resp.id);
      this.loadPropertyDetails(resp.id) 
      this.findInfosColumnConfigFromDataBaseByIdLineProduct("database" , this.productLineNumber )
})
  }

  ngOnInit(): void {


    this.loadDataSourceWithParams();
    
  }

  loadPropertyDetails(id) {
    this.loaderSelectPropertyDetails = true ;
    this.selectPropertyDetails =[] ;
    this.ruleService
      .findPropertyDetails(id)
      .subscribe((res) => {
        this.selectPropertyDetails = res;
        this.loaderSelectPropertyDetails = false ;
      });
  }

  loadDataSourceWithParams() {
   this.loaderDataSourceWithParams = true ;
    this.dataSourceResultService.get().subscribe((res) => {
      this.dataSourceResults = res;
      this.loaderDataSourceWithParams = false ;
    } , (err)=>{
      this.loaderDataSourceWithParams = false ;
    });
  }

  onDataSourceSelected() {
    this.loadTablePrincipal(
      this.formFromDatabase.value.connexion_name
    );
  }

  loadTablePrincipal(idDataSource: string) {
    this.loaderDataSourceSelected = true ;
    this.dataSourceResultService
      .getDatSourceTable(idDataSource)
      .subscribe((res) => {
        this.dataSourceTables = res;
        this.loaderDataSourceSelected = false ;
      } , (err)=>{
        this.loaderDataSourceSelected = false ;
      });
  }

  loadTableFieldPrimary(data_source_id , source_table_name) {
    this.loaderTableSelected = true ;
    this.dataSourceResultService
      .findColumnsByTableNameAndIdDataSource(
        data_source_id,
        source_table_name
      )
      .subscribe((res) => {
        this.loaderTableSelected = false ;
        this.colonneFields = res ;
         
      });
  }

  loadValueColumn(data_source_id , source_table_name , source_column_name) {
    this.loaderColonneSelected = true ;
    this.colonneValueFields = [];
    this.dataSourceResultService
      .findValueByColumnName(
        data_source_id,
        source_table_name,
        source_column_name
      )
      .subscribe((res) => {

               res.map(el=>  this.colonneValueFields.push({label:el}))
               this.loaderColonneSelected = false ;

               });
  }

  onTableSelected() {
    this.loadTableFieldPrimary(this.formFromDatabase.value.connexion_name, this.formFromDatabase.value.source_table)
        
    }

  onColonneSelected(){

     this.loadValueColumn(this.formFromDatabase.value.connexion_name, this.formFromDatabase.value.source_table ,this.formFromDatabase.value.colonne_source)

    }
 

  onSubmitFromDatabase(){

    let values = this.transformArrayToString(this.formFromDatabase.value.selected_value)

   let connexions =  this.dataSourceResults.filter(el=>el.id==this.formFromDatabase.value.connexion_name)

   let params: ParamsConfigColumn= {
      colone_parametrable: this.formFromDatabase.value.col_parametrable,
      type_column: this.formFromDatabase.value.type_colonne,
      connexion_name: connexions[0].name,
      column_source: this.formFromDatabase.value.colonne_source,
      table_name: this.formFromDatabase.value.source_table,
      valeurs:values
  }

    let postData : ConfigColumn = {
      product_line :this.productLineNumber,
      source_type : "database",
       params : params 
    }

    this.loaderPostAddFromDataBase= true ;

   this.configurationColumnService._add(postData).subscribe(
      (resp)=>{

        this.findInfosColumnConfigFromDataBaseByIdLineProduct("database",this.productLineNumber)

        this.toastService.show(
          `Item ajouté avec succes`,
          { classname: 'border border-success fw-bold', delay: 1000 }
        );
        this.loaderPostAddFromDataBase= false ;

      },
      (err)=>{

        this.loaderPostAddFromDataBase= false ;
        this.error =
        "Désolé ! L'opération demandée n'a pas été effectuée correctement, veuillez réessayer plus tard";

      }
    )


  }


  onRemoveConfigDataSource(id){

    this.loaderPostAddFromDataBase = true ;

    this.configurationColumnService._delete(id).subscribe
    (
      (resp)=>{
        this.findInfosColumnConfigFromDataBaseByIdLineProduct("database", this.productLineNumber)
        this.toastService.show(
          `Item supprimé avec succes`,
          { classname: 'border border-success fw-bold', delay: 1000 }
        );
        this.loaderPostAddFromDataBase = false ;
      },
      (err)=>{
        this.loaderPostAddFromDataBase = false ;
      }
    )

  }


  findInfosColumnConfigFromDataBaseByIdLineProduct(typeBD , id){
     this.dataFromDataBases = []
    this.configurationColumnService.getInfosColumnConfigFromByIdLineProduct(typeBD,id)
    .subscribe((res)=>{
    this.dataFromDataBases = res ;
    })

  }




  transformArrayToString(columns) {
    const labels = columns.map(column => column.label);
    return labels.join(';');
  }

}
