import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { LineProductService } from 'src/app/core/sdk/http/line_product.service';
import { RuleService } from 'src/app/core/sdk/http/rule.service';
import { UserService } from 'src/app/core/sdk/http/user.service';
import { LineProduct } from 'src/app/core/sdk/models/line-product';
import { Rule } from 'src/app/core/sdk/models/rule/rule';
import { ToastService } from 'src/app/core/toast/toast.service';

type HideOrShowView = {
  viewAdd: boolean;
  viewUpdate: boolean;
  viewTable: boolean;
};
@Component({
  selector: 'app-list-rules',
  templateUrl: './list-rules.component.html',
  styleUrls: ['./list-rules.component.scss']
})
export class ListRulesComponent implements OnInit {

  error:string ;
  listRuleByLineProduct: Rule[] = [];
  lineProducts : LineProduct[] = []
  formLineProduct: FormGroup;
  defaultSelectedOption: string = 'valeur_par_defaut';
  currentLineProduct : string ;
  lineProductSelected: string="" ;
  @Output() sendEventValueViewLineProduct = new EventEmitter<HideOrShowView>();

  constructor(public userService: UserService  ,private formBuilder: FormBuilder, public toastService: ToastService,public ruleService: RuleService , private lineProductService:LineProductService ){

  }

  ngOnInit(): void {

    this.loadLineProduct()
   
    this.formLineProduct = this.formBuilder.group({
      lineProduct: new FormControl('', [Validators.required]),
    });


  }


  loadLineProduct(){
    this.lineProductService._get().subscribe(
      (res)=>{
        this.lineProducts = res ;
        this.lineProductSelected=res[0].id
        this.currentLineProduct = res[0].product_line_label
        this.loadRuleByIdLineproduct(res[0].id)
      })
  }

  loadLineProductById(id){

    this.lineProductService._getLineProductById(id).subscribe((res)=>{
      this.currentLineProduct = res.product_line_label

    })
  }

  loadRuleByIdLineproduct(idLineProduct) {
    this.listRuleByLineProduct =[]
    this.ruleService.findRuleByIdProductLine(idLineProduct).subscribe(
      (res) => {
      
        this.listRuleByLineProduct = res;
      },
      (err) => {}
    );
  }

  onLineProductChange(){
    this.loadRuleByIdLineproduct(this.lineProductSelected)
    this.loadLineProductById(this.lineProductSelected)
  }

  goToConfigurationRule() {
    this.lineProductService.idLineProduct$.next(parseInt(this.lineProductSelected))
    this.updateValueView(true,false,false);
  }

  editConfigurationRule(item : LineProduct){

   
    this.lineProductService.idLineProduct$.next(parseInt(this.lineProductSelected))

    this.ruleService.idRule$.next(parseInt(item.id))

    
    this.updateValueView(false,true,false);

  }

  get f() {
    return this.formLineProduct.controls;
  }

  onRemoveRule(id){
    this.ruleService._delete(id).subscribe(
      (res) => {
        this.toastService.show(`Regle supprimé avec succes`, {
          classname: 'border border-success fw-bold',
          delay: 1000,
        });
        this.loadRuleByIdLineproduct(this.lineProductSelected)
      },
      (error) => {
        if (error.error && error.error.message) {
          this.error = error.error.message;
        } else {
          this.error =
            "Désolé ! L'opération demandée n'a pas été effectuée correctement, veuillez réessayer plus tard";
        }
      }
    );

  }
  updateValueView(valueviewAddRule:boolean , valueviewUpdateRule:boolean, valueViewTableLineRule:boolean){

    let hideOrShowView : HideOrShowView = {
      viewAdd:  valueviewAddRule,
      viewUpdate : valueviewUpdateRule,
      viewTable: valueViewTableLineRule
    }
    this.sendEventValueViewLineProduct.emit(hideOrShowView)
  }
}
