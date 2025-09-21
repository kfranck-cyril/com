import {
  AfterViewInit,
  Component,
  EventEmitter,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { SwalComponent } from '@sweetalert2/ngx-sweetalert2';
import { LineProductService } from 'src/app/core/sdk/http/line_product.service';
import { RuleService } from 'src/app/core/sdk/http/rule.service';
import { PropertyDetails } from 'src/app/core/sdk/models/dataSource/property_details';
import { PostRule } from 'src/app/core/sdk/models/rule/post_rule';

import '../../../core/utils/jquery-querybuilder.d.ts';

import * as $ from 'jquery';

import { ConfigurationColumnService } from 'src/app/core/sdk/http/configuration_column.service';
import { CalculateField } from 'src/app/core/sdk/models/calculate-field/calculate_field';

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
  selector: 'app-add-rules',
  templateUrl: './add-rules.component.html',
  styleUrls: ['./add-rules.component.scss'],
})
export class AddRulesComponent implements OnInit, AfterViewInit {
  isShowMessageErrorCreateRule: boolean = false;
  name_regle: string;
  champs = [];
  frequence :Frequences ;
  formules = [];
  selectedGroupByColonne: any[];
  filteredGroupColonnes: any[];
  selectPropertyDetails: PropertyDetails[] = [];
  filterPropertyDetails: PropertyDetails[] = [];
  fieldComission: string;
  fieldComissionOperator: string;
  fieldComissionValue: number;
  idLineProduct: number;
  showButtonLoading = false;
  showButtonSubmit = true;
  checked: boolean;
  counter_alias = 0;
  dataCalculateFields: CalculateField[] = [];
  isShowFilterCalculer: boolean = false;
  isShowFilter: boolean = false;
  modeFrequence:string ;
  list_mode_frequence = [{code:"fixe" , label:"Fixe"} , {code:"balayage" , label:"Balayage"} , {code:"dans_le_mois" , label:"Dans le Mois"}]
  currentLineProduct : string ;

  // *********************************      10-04-2025       ***************************
  Type_de_frequence = [
    {value:"daily" , label:"Daily"},
    {value:"biweekly" , label:"Biweekly"},
    {value:"monthly" , label:"Monthly"},
    {value:"weekly" , label:"Weekly"}
  ]
  // infosDaily : boolean = true
  infosBiweekly : boolean = false
  infosMonthly : boolean = false
  infosWeekly : boolean = false
  name_frequence: string = ''
  // *********************************      10-04-2025       ***************************

  @ViewChild('confirmSwal')
  public readonly confirmSwal!: SwalComponent;

  @Output() sendEventValueViewLineProduct = new EventEmitter<HideOrShowView>();

  constructor(
    private ruleService: RuleService,
    private lineProductService: LineProductService,
    private configurationColumnService: ConfigurationColumnService
  ) {}
  ngOnChanges(changes: SimpleChanges): void {}
  ngAfterViewInit(): void {}

  ngOnInit(): void {
    // *********************************      10-04-2025       ***************************
    this.Type_de_frequence
    this.frequence = {
      colonne: '',
      frequency_type: null,
      interval: null,
      scan: false,
      sliding: false,
      next_execution_date	: null,
      mid_month: false,
      end_month: false,
    }
    console.log("this.frequence =>", this.frequence);
  

    const $ = require('jquery');
    require('jquery-querybuilder');
    this.checked = true;
    this.champs.push({ function: '', field: '' });
    this.formules.push({ fieldComissionOperator: '', fieldComissionValue: '' });
    // this.frequences
    // console.log("this.frequences =>", this.frequences);
    
    // this.frequences2025 = { colonne: '', periode: '', nombre: '' };
    this.lineProductService.getIdLineProductObs().subscribe(
      (res) => {
      this.idLineProduct = res;
      this.loadPropertyDetails(this.idLineProduct);
       this.loadDataCalculateField(this.idLineProduct);
       this.loadLineProduct(this.idLineProduct)
    });
  }
  
onChangeFrequence(e: any) {
  this.name_frequence = e.target.value;
  console.log("type de frequence ==>",this.name_frequence);

  this.infosBiweekly = false
  this.frequence.scan = false
  this.frequence.sliding = false
 
  switch (this.name_frequence) {
    case 'weekly':
      this.infosWeekly = true;
      break;
    case 'monthly':
      this.infosMonthly = true;
      break;
    case 'biweekly':
      this.infosBiweekly = true;
      break;
  }
}
  loadLineProduct(id){
    this.lineProductService._getLineProductById(id).subscribe((res)=>{
      this.currentLineProduct = res.product_line_label

    })
  }

  loadPropertyDetails(id) {
    this.filterPropertyDetails = [];
    this.selectPropertyDetails = [];
    this.ruleService
      .findPropertyDetails(this.idLineProduct)
      .subscribe((res) => {
        this.filterPropertyDetails = res;
        this.selectPropertyDetails = res;
        
        if (this.selectPropertyDetails.length != 0) {
          this.isShowFilter = true;
          this.queryBuilderconfig(this.selectPropertyDetails);
        }

        const result = this.selectPropertyDetails.filter((el) =>
          el?.field?.startsWith('__')
        );

        if (result.length != 0) {
          this.isShowFilterCalculer = true;

          this.queryBuilderconfigCalculer(result);
        }
      });
  }

  queryBuilderconfig(data: PropertyDetails[]) {
    setTimeout(() => {
      const options = {
        lang: {
          add_rule: 'Ajouter une règle',
          add_group: 'Ajouter un groupe',
          delete_rule: 'Supprimer',
          delete_group: 'Supprimer',
        },

        display_empty_filter: true,
        filters: data,
      };
      $('#query-builder').queryBuilder(options);
    }, 100);
  }

  queryBuilderconfigCalculer(data: PropertyDetails[]) {
    setTimeout(() => {
      const options = {
        lang: {
          add_rule: 'Ajouter une règle',
          add_group: 'Ajouter un groupe',
          delete_rule: 'Supprimer',
          delete_group: 'Supprimer',
        },
        display_empty_filter: true,
        filters: data,
      };

      $('#query-builder-calculer').queryBuilder(options);
    }, 100);
  }

  redirectListRules() {
    this.updateValueView(false, false, true);
  }

  ajouterChamp() {
    this.champs.push({ function: '', field: '' });
  }
  
  ajouterFormule() {
    this.formules.push({ fieldComissionOperator: '', fieldComissionValue: '' });
  }
  // this.formules.push({ fieldComissionOperator: '', fieldComissionValue: '' });
  // this.frequences.push({ colonne: '', periode: '', nombre: '' });
  supprimerChampFormule(index: number) {
    this.formules.splice(index, 1);
  }
  supprimerChamp(index: number) {
    this.champs.splice(index, 1);
  }

  onlyAllowNumbers(event: KeyboardEvent) {
    const charCode = event.which ? event.which : event.keyCode;
    // Autoriser uniquement les chiffres (0-9)
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
    }
  }

  createRule() {
    this.showButtonLoading = true;
    this.showButtonSubmit = false;

    let array_select = [];

    // let array_frequence = [];
    let array_formule = [];

    let field_alias_commision: string="";

    let initial_field_value: string="";

    let sql_field_calculer: string = '';

    let sql_field: string = '';

    let json_select_calculate = [];

    let sql_calculer = null;
    let json_rules_calculer = {};

    let array_select_calculer = [];

    this.champs.forEach((el) => {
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
        });
        let dataCalculateField = this.dataCalculateFields.filter(
          (item) => item.params.alias == el.field
        );
        json_select_calculate.push(dataCalculateField[0].params);
      }
    });

    array_select_calculer.forEach((el) => {
      if (el.field == this.fieldComission) {
        initial_field_value = el.field;
        field_alias_commision = el.field;
      }
    });

    array_select.forEach((el) => {
      if (el.field == this.fieldComission) {
        if (el.alias=='') {
          initial_field_value = el.field;
          field_alias_commision = el.field;
        } else {
          initial_field_value = el.field;
          field_alias_commision = el.alias;
        }
   
      }
    });


    // this.frequences.forEach((el) => {
    //   array_frequence.push({
    //     colonne: el.colonne,
    //     periodicite: el.periode + el.nombre,
    //   });
    // });
    this.formules.forEach((el) => {
      array_formule.push({
        operateur: el.fieldComissionOperator,
        value: el.fieldComissionValue,
      });
    });
    

    var sql = $('#query-builder').queryBuilder('getSQL');

    if (this.isShowFilterCalculer != false) {
      sql_calculer = $('#query-builder-calculer').queryBuilder('getSQL');
      json_rules_calculer = $('#query-builder-calculer').queryBuilder(
        'getRules'
      );
    }

    let json_rules = $('#query-builder').queryBuilder('getRules');

    if (sql_calculer != null) {
      sql_field_calculer = sql_calculer.sql;

    }

    if (sql != null) {
      sql_field = sql.sql;

    }

    if (json_rules_calculer == null) {
      json_rules_calculer = {};
    }

    if (json_rules == null) {
      json_rules = {};
    }

    if (this.modeFrequence ==undefined) {
      this.modeFrequence=""
    }
    // let object_frequence: Frequences = this.frequence;
    const object_frequence: any = {
      colonne:this.frequence.colonne,
      next_execution_date	: this.frequence.next_execution_date	,
      frequency_type: this.frequence.frequency_type,
      interval: this.frequence.interval,
      scan: this.frequence.scan,
      sliding: this.frequence.sliding
    }; 
    
    if (!object_frequence.scan) {
      object_frequence.sliding = false;
    }
    
    // if (this.infosWeekly) {
    //   object_frequence.week_duration = this.frequence.week_duration;
    // }
    // if (this.infosMonthly) {
    //   object_frequence.month_duration = this.frequence.month_duration;
    // }
    if (this.infosBiweekly) {
      object_frequence.mid_month = this.frequence.mid_month;
      object_frequence.end_month = this.frequence.end_month;  
      object_frequence.scan = NaN    
      object_frequence.sliding = NaN   
      
    }

    let array_frequence = []
    array_frequence.push(object_frequence)

    console.log('Données envoyées :', object_frequence);

    // *******************************************
    let divisionByZeroError = false;

    this.formules.forEach((el) => {
      if (el.fieldComissionOperator === '/' && Number(el.fieldComissionValue) === 0) {
        divisionByZeroError = true;
      }
      array_formule.push({
        operateur: el.fieldComissionOperator,
        value: el.fieldComissionValue,
      });
    });

    if (divisionByZeroError) {
      this.isShowMessageErrorCreateRule = true;
      setTimeout(() => {
        this.isShowMessageErrorCreateRule = false;
      }, 4000);
      this.showButtonLoading = false;
      this.showButtonSubmit = true;
      return; // stop the function to avoid submission
    }

    // *******************************************
    let rule = {
      select_calculer: json_select_calculate,
      select: array_select,
      filter: sql_field,
      filter_calculer: sql_field_calculer,
      frequence: array_frequence,
      group_by: this.selectedGroupByColonne,
      formule: {//
        initial_field: initial_field_value,
        field: field_alias_commision,
        taux: array_formule,
      },
    };
    console.log("rule add ==>", rule);
    

    let dataCreateRule: PostRule = {
      product_line: this.idLineProduct,
      rule_name: this.name_regle,
      active_rule: true,
      params: rule,
      rule_json: json_rules,
      rule_json_calculer: json_rules_calculer,
    };

    this.ruleService._add(dataCreateRule).subscribe(
      () => {
        this.showButtonLoading = false;
        this.showButtonSubmit = true;
        this.confirmSwal.fire();
      },
      (err) => {
        this.showButtonLoading = false;
        this.showButtonSubmit = true;
      }
    );
  }
  // ajouterFrequence() {
  //   this.frequences.push({ colonne: '', periode: '', nombre: '' });
  // }
  filterGroupyColonne(event) {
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

  goToViewListRule() {
    this.updateValueView(false, false, true);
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
