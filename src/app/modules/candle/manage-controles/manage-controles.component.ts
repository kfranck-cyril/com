import { Component, OnInit } from '@angular/core';

type HideOrShowView = {
  viewAdd: boolean;
  viewUpdate: boolean;
  viewTable: boolean;
};

@Component({
  selector: 'app-manage-controles',
  templateUrl: './manage-controles.component.html',
  styleUrls: ['./manage-controles.component.scss']
})
export class ManageControlesComponent {
  code_module = "candle"; //page tiitle attribute
  name_module = "Candle"; //page tiitle attribute
  title_page = "Gestion des contrôles"; //page tiitle attribute

  viewAddControle:boolean= false ;
  viewEditControle:boolean= false ;
  viewListControle:boolean= true ;

 

  updateViewTableOrAdd(value :HideOrShowView){

    this.viewListControle = value.viewTable;
    this.viewAddControle = value.viewAdd;
    this.viewEditControle = value.viewUpdate;
  }

}
