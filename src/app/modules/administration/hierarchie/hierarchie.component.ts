import { Component, OnInit } from '@angular/core';

type HideOrShowView = {
  viewAddHierarchie: boolean;
  viewUpdateHierarchie: boolean;
  viewListHierarchie: boolean;
};

@Component({
  selector: 'app-hierarchie',
  templateUrl: './hierarchie.component.html',
  styleUrls: ['./hierarchie.component.scss']
})
export class HierarchieComponent  {

  isViewTableListHierarchie = true;
  isViewAddNewHierarchie = false;
  isViewUpdateHierarchie = false;



  updateViewTableOrAddLineHierarchie(value :HideOrShowView){
    this.isViewTableListHierarchie = value.viewListHierarchie;
    this.isViewAddNewHierarchie = value.viewAddHierarchie;
    this.isViewUpdateHierarchie = value.viewUpdateHierarchie

  }
 

}
