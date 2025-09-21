import { Component, EventEmitter, OnInit, Output } from '@angular/core';

type HideOrShowView = {
  viewAddHierarchie: boolean;
  viewListHierarchie: boolean;
};

@Component({
  selector: 'app-add-new-hierarchie',
  templateUrl: './add-new-hierarchie.component.html',
  styleUrls: ['./add-new-hierarchie.component.scss']
})
export class AddNewHierarchieComponent {
 
  @Output() sendEventValueViewLineHierarchie = new EventEmitter<HideOrShowView>();



  redirectToListHierarchie(event: Event){
    event.preventDefault();
    this.updateValueViewLineHierarchie(false,true);
  }

  updateValueViewLineHierarchie(valueviewAddHierarchie:boolean , valueViewTableListHierarchie:boolean){

    let hideOrShowView : HideOrShowView = {
      viewAddHierarchie:  valueviewAddHierarchie,
      viewListHierarchie: valueViewTableListHierarchie
    }
    this.sendEventValueViewLineHierarchie.emit(hideOrShowView)

  }

}
