import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ConfigurationColumnService } from 'src/app/core/sdk/http/configuration_column.service';
import { LineProductService } from 'src/app/core/sdk/http/line_product.service';
import { RuleService } from 'src/app/core/sdk/http/rule.service';
import { UserService } from 'src/app/core/sdk/http/user.service';
import { CalculateField, ParamCalculateField } from 'src/app/core/sdk/models/calculate-field/calculate_field';
import { PropertyDetails } from 'src/app/core/sdk/models/dataSource/property_details';
import { ToastService } from 'src/app/core/toast/toast.service';

@Component({
  selector: 'app-calculated-field',
  templateUrl: './calculated-field.component.html',
  styleUrls: ['./calculated-field.component.scss']
})
export class CalculatedFieldComponent implements OnInit{


  champs_calculate = [];
  counter_alias = 0;
  selectPropertyDetails: PropertyDetails[] = [];
  productLineNumber: number;
  dataCalculateFields: CalculateField[] = []
  formCalculateField: FormGroup;
  checked :boolean =true;
  loaderPost:boolean=false ;
  showError:boolean= false ;
  msgError:string = ""
  error: string;


  constructor(public userService:UserService, public toastService: ToastService , private formBuilder: FormBuilder,private configurationColumnService : ConfigurationColumnService ,private lineProductService: LineProductService ,   private ruleService : RuleService){

  }


  ngOnInit(): void {
    this.formCalculateField = this.formBuilder.group({

      function_field_1: new FormControl('', [Validators.required]),
      field_1: new FormControl('', [Validators.required]),
      operateur: new FormControl('', [Validators.required]),
      function_field_2:new FormControl('', [Validators.required]),
      field_2 : new FormControl('', [Validators.required]),
      field_input :  new FormControl('', ),
      type_field_2 :  new FormControl('field', [Validators.required]),
      checked :  new FormControl<boolean>(true),
      alias :  new FormControl('', [Validators.required]),
    });


    this.lineProductService.getLineProductObs().subscribe((resp)=>{
      this.productLineNumber = parseInt(resp.id);
      this.loadPropertyDetails(resp.id) 
      this.loadDataCalculateField(resp.id)
})
    
  }


  onSubmitCalculateField(){

    this.loaderPost  = true ;
    if ( !this.checked) {
      this.formCalculateField.get('field_2').setValue(this.formCalculateField.value.field_input)
    }

  

    let data :ParamCalculateField = {
      function_field_1: this.formCalculateField.value.function_field_1,
      field_1: this.formCalculateField.value.field_1,
      operateur: this.formCalculateField.value.operateur,
      function_field_2: this.formCalculateField.value.function_field_2,
      type_field_2:this.formCalculateField.value.type_field_2,
      field_2: this.formCalculateField.value.field_2,
      alias: "__"+this.formCalculateField.value.alias
    }

    let post = {
      product_line:this.productLineNumber,
      params:data
    }

    
    this.configurationColumnService.createCalculateField(post)
    .subscribe((resp)=>{

      this.formCalculateField.reset();
      this.loadPropertyDetails(this.productLineNumber) 
      this.loadDataCalculateField(this.productLineNumber)

      this.toastService.show(
        `Element ajouté avec succes`,
        { classname: 'border border-success fw-bold', delay: 1000 }
      );

      this.loaderPost = false ;
    } ,
    (err)=>{
      this.error =
      "Désolé ! L'opération demandée n'a pas été effectuée correctement, veuillez réessayer plus tard";
      this.loaderPost = false ;
    })
  }


  loadPropertyDetails(id) {

    this.selectPropertyDetails = [];
    this.ruleService
      .findPropertyDetails(this.productLineNumber)
      .subscribe((res) => {
        this.selectPropertyDetails = res;
      });
  }


  loadDataCalculateField(id){
    this.dataCalculateFields =[]
    this.configurationColumnService.getDataCalculateField(id)
    .subscribe((resp)=>{
       this.dataCalculateFields = resp ;
    } , 
    (err)=>{

    })
  }

  onRemoveCalculateField(id){

    this.loaderPost = true ;

    this.configurationColumnService.removeCalculateField(id).subscribe
    (
      (resp)=>{
        this.loadDataCalculateField(this.productLineNumber)
        this.toastService.show(
          `Item supprimé avec succes`,
          { classname: 'border border-success fw-bold', delay: 1000 }
        );
        this.loaderPost = false ;
      },
      (err)=>{
        this.loaderPost = false ;
      }
    )

  }

  onChangeStatut(e) {
   
    this.checked = e.checked;

    if (this.checked) {

      this.formCalculateField.get('type_field_2').setValue('field');
    } else {
      this.formCalculateField.get('type_field_2').setValue('value');

      this.formCalculateField.get('function_field_2').setValue('');
      this.formCalculateField.get('field_2').setValue(this.formCalculateField.value.field_input);
    }

  }
  
}
