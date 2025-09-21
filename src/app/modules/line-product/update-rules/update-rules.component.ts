import {
  AfterViewInit,
  Component,
  EventEmitter,
  OnDestroy,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { SwalComponent } from '@sweetalert2/ngx-sweetalert2';
import { Subject, combineLatest, forkJoin, takeUntil } from 'rxjs';
import { LineProductService } from 'src/app/core/sdk/http/line_product.service';
import { RuleService } from 'src/app/core/sdk/http/rule.service';
import { PropertyDetails } from 'src/app/core/sdk/models/dataSource/property_details';
import { PostRule } from 'src/app/core/sdk/models/rule/post_rule';

import '../../../core/utils/jquery-querybuilder.d.ts';

import * as $ from 'jquery';

import { ToastService } from 'src/app/core/toast/toast.service';
import { CalculateField } from 'src/app/core/sdk/models/calculate-field/calculate_field';
import { ConfigurationColumnService } from 'src/app/core/sdk/http/configuration_column.service';

type HideOrShowView = {
  viewAdd: boolean;
  viewUpdate: boolean;
  viewTable: boolean;
};
type Frequences = {
  colonne: string;
  frequency_type: string;
  interval: number;
  scan: boolean;
  sliding: boolean;
  next_execution_date	: Date | string
  mid_month?: boolean,
  end_month?: boolean,
  month_duration?: number,
  week_duration?: number,
};

@Component({
  selector: 'app-update-rules',
  templateUrl: './update-rules.component.html',
  styleUrls: ['./update-rules.component.scss'],
})
export class UpdateRulesComponent implements OnInit, AfterViewInit, OnDestroy {
  error = '';
  isShowMessageErrorCreateRule: boolean = false;
  loaderViewUpdate: boolean = false;
  viewUpdate: boolean = false;
  name_regle_update: string;
  champs_edit = [];
  // frequences_edit = [];
  frequence_edit :Frequences ;
  infosBiweekly_edit : boolean = false
  infosMonthly_edit : boolean = false
  infosWeekly_edit : boolean = false
  name_frequence_edit: string = ''
  formules_edit = [];
  selectedGroupByColonneUpdate: any[];
  fieldComissionUpdate: string;
  selectPropertyDetails: PropertyDetails[] = [];
  fieldComissionOperatorUpdate: string;
  fieldComissionValueUpdate: number;
  filteredGroupColonnes: any[];
  rule_id: any;
  idLineProduct: any;
  showButtonLoading = false;
  showButtonSubmit = true;
  ruleJson: any;
  ruleJsonCalculer:any
  isViewFilter = true;
  currentLineProduct : string ;
  @Output() sendEventValueViewLineProduct = new EventEmitter<HideOrShowView>();

  @ViewChild('confirmSwal')
  public readonly confirmSwal!: SwalComponent;

  unsubscribe$: Subject<boolean> = new Subject();

  dataCalculateFields: CalculateField[] = [];

  isShowFilterCalculer:boolean = false ;
  isShowFilter:boolean = true ;
  modeFrequence:string ;
  list_mode_frequence = [{code:"fixe" , label:"Fixe"} , {code:"balayage" , label:"Balayage"} , {code:"dans_le_mois" , label:"Dans le Mois"}]
  Type_de_frequence_edit = [
    {value:"daily" , label:"Daily"},
    {value:"biweekly" , label:"Biweekly"},
    {value:"monthly" , label:"Monthly"},
    {value:"weekly" , label:"Weekly"}
  ]

  constructor(
    private configurationColumnService: ConfigurationColumnService,
    private ruleService: RuleService,
    private lineProductService: LineProductService,
    public toastService: ToastService
  ) {}

  ngOnDestroy(): void {
    $('#query-builder-update').queryBuilder('reset');
    this.unsubscribe$.next(true);
    this.unsubscribe$.complete();
  }

  ngAfterViewInit(): void {}

  ngOnInit(): void {
    this.Type_de_frequence_edit
    const $ = require('jquery');
    require('jquery-querybuilder');
    this.getIdRuleAndIdLineProduct();
  }

  loadLineProduct(id){
    this.lineProductService._getLineProductById(id).subscribe((res)=>{
      this.currentLineProduct = res.product_line_label
    

    })
  }

  getIdRuleAndIdLineProduct() {
    combineLatest([
      this.ruleService.getIdRuleObs(),
      this.lineProductService.getIdLineProductObs(),
    ])
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe(([resIdRule, resIdLineProduct]) => {
       
        this.loaderViewUpdate = true;
        this.rule_id = resIdRule;
        this.idLineProduct = resIdLineProduct;

        this.initRuleConfiguration(resIdRule, resIdLineProduct);
        this.loadDataCalculateField(resIdLineProduct);
        this.loadLineProduct(resIdLineProduct)
      });
  }

  supprimerChampEdit(index: number) {
    this.champs_edit.splice(index, 1);
  }
  supprimerChampFormuleUpdate(index: number) {
    this.formules_edit.splice(index, 1);
  }

  initRuleConfiguration(resIdRule, resIdLineProduct) {
    // this.frequences_edit = [];
    this.frequence_edit = {
      colonne: '',
      frequency_type: null,
      interval: null,
      scan: false,
      sliding: false,
      next_execution_date	: null,
      mid_month: false,
      end_month: false,
    }
    this.champs_edit = [];
    this.formules_edit = [];

    forkJoin([
      this.ruleService.findParmsRulesById(resIdRule),
      this.ruleService.findPropertyDetails(resIdLineProduct),
    ]).subscribe(([resParamsRule, resPropertyDetails]) => {
      
      this.loaderViewUpdate = false;
      this.selectPropertyDetails = resPropertyDetails;
      this.name_regle_update = resParamsRule.rule_name;
      this.modeFrequence = resParamsRule.params.mode_frequence;

      resParamsRule.params.select_calculer.map((el) => {
        let champ = { function: '', field: '', alais: '' };
        champ.alais = el.alias.toLowerCase();
        champ.field = el.alias;
        champ.function = '';
        this.champs_edit.push(champ);
      });

      resParamsRule.params.select.map((el) => {
        let champ = { function: '', field: '', alais: '' };
        champ.alais = el.alias.toLowerCase();
        champ.field = el.field.toLowerCase();
        champ.function = el.function;
        this.champs_edit.push(champ);
      });

      console.log("resParamsRule.params.frequence ==>", resParamsRule.params.frequence);
      resParamsRule.params.formule['taux'].map(
        (el)=>{
          let formule = { operateur: '', value: ''};
          formule.operateur = el.operateur;
          formule.value = el.value;

          this.formules_edit.push(formule);
          
        }
      )

      resParamsRule.params.frequence.map(
        (el:any)=>{
          this.frequence_edit = {
            colonne: el.colonne,
            frequency_type: el.frequency_type,
            interval: el.interval,
            scan: el.scan,
            sliding: el.sliding,
            next_execution_date	: el.next_execution_date	,
            mid_month: el.mid_month,
            end_month: el.end_month,
          };

          this.onChangeFrequence({ target: { value: el.frequency_type } });

          console.log("frequence_edit ==>", this.frequence_edit);
        }
      )
      // resParamsRule.params.frequence.map((el) => {
        // let periode = el?.periodicite.substring(0, 1);
        // let nombre = el?.periodicite.substring(1);

        // this.frequences_edit.push({
        //   colonne: el.colonne,
        //   periode: periode,
        //   nombre: nombre,
        // });
      // });
        
      // **********************

      
     // ****************************** test ***************************

        // const data = JSON.parse(localStorage.getItem("data") || 'null');
        // if (data) {
        //   console.log("data edit  =>", data);
        //   data.params.frequence.map(
        //     (el)=>{
        //       this.frequence_edit = {
        //         frequency_type: el['frequency_type'],
        //         interval: el['interval'],
        //         scan: el['scan'],
        //         sliding: el['sliding'],
        //         next_execution_date	: el['next_execution_date	'],
        //         mid_month: el['mid_month'],
        //         end_month: el['end_month'],
        //         month_duration: el['month_duration'],
        //         week_duration: el['week_duration'],
        //       }
        //       console.log("frequence_edit ==>", this.frequence_edit);
        //     }
        //   )

        //   data.params.formule.taux.map(
        //     (formule)=>{
        //       this.fieldComissionOperatorUpdate = formule.operateur
        //       this.fieldComissionValueUpdate = formule.value
        //       console.log("formule (fieldComissionValueUpdate) ==>", this.fieldComissionValueUpdate);

        //       this.formules_edit.push({
        //         operateur: this.fieldComissionOperatorUpdate,
        //         value: this.fieldComissionValueUpdate,
        //       });
        //     }
        //   )
        // } else {
        //   console.log("Aucune donnée trouvée dans le localStorage");
        // }
// ***************************************************    ***********************************************

      this.selectedGroupByColonneUpdate = resParamsRule.params.group_by;

      this.fieldComissionUpdate = resParamsRule.params.formule.initial_field;

      // this.fieldComissionOperatorUpdate =
      //   resParamsRule.params.formule.operateur;

      // this.fieldComissionValueUpdate = resParamsRule.params.formule.value;
      // resParamsRule.params.formule.taux.map()
      this.ruleJson = resParamsRule.rule_json;
      this.ruleJsonCalculer=  resParamsRule.rule_json_calculer ;
      

      // this.formules_edit.push({
      //   operateur: this.fieldComissionOperatorUpdate,
      //   value: this.fieldComissionValueUpdate,
      // });

      if ( this.ruleJson==null || this.ruleJson == ''|| Object.keys(this.ruleJson).length == 0 ) {
        this.ruleJson = {
          condition: 'AND',
          rules: [
            {
              id: '',
              operator: '',
              value: '',
            },
          ],
        };
        this.queryBuilderconfigUpdate(resPropertyDetails, this.ruleJson);
      
      } 
      
      else {

        this.queryBuilderconfigUpdate(resPropertyDetails, this.ruleJson);
      }

      const result = resPropertyDetails.filter((el) =>
      el?.field?.startsWith('__')
        );

        if (result.length!=0) {

          this.isShowFilterCalculer = true ;
          if (this.ruleJsonCalculer==null  || this.ruleJsonCalculer=='' || Object.keys(this.ruleJsonCalculer).length == 0  ) {
           
           this.ruleJsonCalculer = {
              condition: 'AND',
              rules: [
                {
                  id: '',
                  operator: '',
                  value: '',
                },
              ],
            };
    
            this.queryBuildercalculerconfigUpdate(result, this.ruleJsonCalculer);
    
          } else {
            this.queryBuildercalculerconfigUpdate(result, this.ruleJsonCalculer);
          }
         
        }
    
    });
  }

  queryBuilderconfigUpdate(data: PropertyDetails[], rules) {

    setTimeout(() => {

    const options = {
      lang: {
        add_rule: 'Ajouter une règle',
        add_group: 'Ajouter un groupe',
        delete_rule: 'Supprimer',
        delete_group: 'Supprimer',
        // Autres traductions en français
      },
      filters: data,
      getSQLFieldID: function (field, operator) {
        // In this example, we assume that the field and operator are joined by a '_' character
        // For example, the field ID "name_contains" means that the "name" field has the "contains" operator
        return field + '_' + operator;
      },
      rules: rules,
    };

    $('#query-builder-update').queryBuilder(options);
      
    }, 100);

  }

  queryBuildercalculerconfigUpdate(data: PropertyDetails[], rules) {

    setTimeout(() => {
      const options = {
        lang: {
          add_rule: 'Ajouter une règle',
          add_group: 'Ajouter un groupe',
          delete_rule: 'Supprimer',
          delete_group: 'Supprimer',
          // Autres traductions en français
        },
        filters: data,
        getSQLFieldID: function (field, operator) {
          // In this example, we assume that the field and operator are joined by a '_' character
          // For example, the field ID "name_contains" means that the "name" field has the "contains" operator
          return field + '_' + operator;
        },
        rules: rules,
      };
  
      $('#query-builder-calculer-update').queryBuilder(options);
    }, 100);


  }


  onChangeFrequence(e){
    this.name_frequence_edit = e.target.value;
    console.log("type de frequence ==>",this.name_frequence_edit);

    this.infosBiweekly_edit = false;
    this.frequence_edit.scan = false
    this.frequence_edit.sliding = false
    
   
    switch (this.name_frequence_edit) {
      case 'weekly':
        this.infosWeekly_edit = true;
        break;
      case 'monthly':
        this.infosMonthly_edit = true;
        break;
      case 'biweekly':
        this.infosBiweekly_edit = true;
        break;
    }
    
  }

  onlyAllowNumbers(event: KeyboardEvent) {
    const charCode = event.which ? event.which : event.keyCode;
    // Autoriser uniquement les chiffres (0-9)
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
    }
  }
  
  onUpdateRule() {
    this.showButtonLoading = true;
    this.showButtonSubmit = false;
    let array_select = [];
    // let array_frequence = [];
    let array_formule = [];
    let field_alias_commision: string="";
    let initial_field_value: string ="";
    let filterSql;
    let ruleJson = {};
    let filterSqlUpdate;
    let ruleJsonupdate = {};
    let json_select_calculate = [];
    let sql_calculer = null ;
    let json_rules_calculer = {}
    let array_select_calculer = []
    this.champs_edit.forEach((el) => {
      if (!el.field.startsWith('__')) {
        if (el.function == '') {
          array_select.push({
            function: el.function,
            field: el.field,
            alias: '',
          });
        } else {
          array_select.push({
            function: el.function,
            field: el.field,
            alias: el.function + '_' + el.field,
          });
        }
      } else if (el.field.startsWith('__')) {

        array_select_calculer.push({
          function: el.function,
          field: el.field,
          alias: '',
        })
        let dataCalculateField = this.dataCalculateFields.filter(
          (item) => item.params.alias == el.field
        );
        json_select_calculate.push(dataCalculateField[0].params);
      }
    });

    array_select.forEach((el) => {
     
      if (el.field == this.fieldComissionUpdate) {
        if (el.alias=='') {
          initial_field_value = el.field;
          field_alias_commision = el.field;
        } else {
          initial_field_value = el.field;
          field_alias_commision = el.alias;
        }
    
      }
    });


    array_select_calculer.forEach((el) => {
    
      if (el.field == this.fieldComissionUpdate) {
        initial_field_value = el.field;
        field_alias_commision = el.field;
      }
    });
    
    this.formules_edit.forEach((el) => {
      array_formule.push({
        operateur: el.operateur,
        value: el.value
      });
    });
    // this.frequences_edit.forEach((el) => {
    //   array_frequence.push({
    //     colonne: el.colonne,
    //     periodicite: el.periode + el.nombre
    //   });
    // });
    if (this.isShowFilterCalculer!=false) {
      sql_calculer  = $('#query-builder-calculer-update').queryBuilder('getSQL');

    json_rules_calculer  = $('#query-builder-calculer-update').queryBuilder(
        'getRules'
      );

      ruleJsonupdate = json_rules_calculer==null?{}:json_rules_calculer;
    }
    var sql = $('#query-builder-update').queryBuilder('getSQL');

    var json_rules = $('#query-builder-update').queryBuilder('getRules');

    ruleJson = json_rules == null ? {} : json_rules;

    filterSql = sql == null ? '' : sql.sql;

   

    filterSqlUpdate = sql_calculer ==null? '' : sql_calculer.sql ;
    if (this.modeFrequence ==undefined) {
      this.modeFrequence=""
    }
    
    if (this.modeFrequence ==undefined) {
      this.modeFrequence=""
    }
    // let object_frequence: Frequences = this.frequence;
    const object_frequence_edit: any = {
      colonne: this.frequence_edit.colonne,
      next_execution_date	: this.frequence_edit.next_execution_date	,
      frequency_type: this.frequence_edit.frequency_type,
      interval: this.frequence_edit.interval,
      scan: this.frequence_edit.scan,
      sliding: this.frequence_edit.sliding
    };
    
    // if (object_frequence_edit.scan) {
    //   object_frequence_edit.sliding = this.frequence_edit.sliding;
    // // }
    // if (this.infosWeekly_edit) {
    //   object_frequence_edit.week_duration = this.frequence_edit.week_duration;
    // }
    // if (this.infosMonthly_edit) {
    //   object_frequence_edit.month_duration = this.frequence_edit.month_duration;
    // }
    if (this.infosBiweekly_edit) {
      object_frequence_edit.mid_month = this.frequence_edit.mid_month;
      object_frequence_edit.end_month = this.frequence_edit.end_month;
      object_frequence_edit.scan =NaN
      object_frequence_edit.sliding = NaN
    }

    let array_frequence_edit = []
    array_frequence_edit.push(object_frequence_edit)

    let rule = {
      select_calculer: json_select_calculate,
      select: array_select,
      filter: filterSql,
      filter_calculer: filterSqlUpdate,
      frequence: array_frequence_edit,
      group_by: this.selectedGroupByColonneUpdate,
      formule: {
        initial_field: initial_field_value,
        field: field_alias_commision,
        taux: array_formule,
      },
    };
    console.log("rule edit ==>", rule);
    // ****************************************************************
    // Vérification division par zéro
    let divisionByZeroError = false;
    this.formules_edit.forEach((el) => {
      if (el.operateur === '/' && Number(el.value) === 0) {
        divisionByZeroError = true;
      }
    });

    if (divisionByZeroError) {
      this.isShowMessageErrorCreateRule = true;
      setTimeout(() => {
        this.isShowMessageErrorCreateRule = false;
      }, 4000);
      this.showButtonLoading = false;
      this.showButtonSubmit = true;
      return; // stop la soumission
    }

    // ****************************************************************

    let dataCreateRule: PostRule = {
      rule_id: this.rule_id,
      product_line: this.idLineProduct,
      rule_name: this.name_regle_update,
      active_rule: true,
      params: rule,
      rule_json: ruleJson,
      rule_json_calculer:ruleJsonupdate
    };
    console.log("dataCreateRule edit ==>", dataCreateRule);

    this.ruleService._update(dataCreateRule).subscribe(
      (ddd) => {
        console.log("ddd edit ==>", ddd);
        this.showButtonLoading = false;
        this.showButtonSubmit = true;
        this.toastService.show(`Regle  ajouté avec succes`, {
          classname: 'border border-success fw-bold',
          delay: 1000,
        });
        this.confirmSwal.fire();
      },
      (err) => {
        this.showButtonLoading = false;
        this.showButtonSubmit = true;
        this.toastService.show(` Echec de la modificationj`, {
          classname: 'border border-danger fw-bold',
          delay: 1000,
        });
        this.error =
          "Désolé ! L'opération demandée n'a pas été effectuée correctement, veuillez réessayer plus tard";
      }
    );
  }
  ajouterChampEdit() {
    this.champs_edit.push({ function: '', field: '' });
  }
  ajouterFormuleEdit(){
    this.formules_edit.push({ fieldComissionOperatorUpdate: '', fieldComissionValueUpdate: '' })
  }

  // ajouterFrequenceEdit() {
  //   this.frequences_edit.push({ colonne: '', periode: '', nombre: '' });
  // } 

  redirectListRules() {
    this.updateValueView(false, false, true);
  }

  goToViewListRule() {
    this.updateValueView(false, false, true);
  }
  filterGroupyColonne(event) {
    //in a real application, make a request to a remote url with the query and return filtered results, for demo we filter at client side
    let filtered: any[] = [];
    let query = event.query;

    for (let i = 0; i < this.selectPropertyDetails.length; i++) {
      let selectProperty = this.selectPropertyDetails[i].label;
      if (selectProperty.toLowerCase().indexOf(query.toLowerCase()) == 0) {
        filtered.push(selectProperty);
      }
    }

    this.filteredGroupColonnes = filtered;
  }

  updateValueView(
    valueviewAddRule: boolean,
    valueviewUpdateRule: boolean,
    valueViewTableLineRule: boolean
  ) {
    let hideOrShowView: HideOrShowView = {
      viewAdd: valueviewAddRule,
      viewUpdate: valueviewUpdateRule,
      viewTable: valueViewTableLineRule,
    };
    this.sendEventValueViewLineProduct.emit(hideOrShowView);
  }

  loadDataCalculateField(id) {
    this.dataCalculateFields = [];
    this.configurationColumnService.getDataCalculateField(id).subscribe(
      (resp) => {
        this.dataCalculateFields = resp;
      },
      (err) => {}
    );
  }
}
