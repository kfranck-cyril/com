import { Component, OnInit } from '@angular/core';


type HideOrShowView = {
  viewAdd: boolean;
  viewUpdate: boolean;
  viewTable: boolean;
};
@Component({
  selector: 'app-configuration-rules',
  templateUrl: './configuration-rules.component.html',
  styleUrls: ['./configuration-rules.component.scss']
})
export class ConfigurationRulesComponent {

  viewAddConfigRule:boolean= false ;
  viewEditConfigRule:boolean= false ;
  viewListRule:boolean= true ;

  code_module = "comm"; //page tiitle attribute
  name_module = "Commission"; //page tiitle attribute
  title_page = "Configuration des règles de commissions"; //page tiitle attribute



  updateViewTableOrAdd(value :HideOrShowView){

    this.viewListRule = value.viewTable;
    this.viewAddConfigRule = value.viewAdd;
    this.viewEditConfigRule = value.viewUpdate;
  }


}
