import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { HierarchieListService } from 'src/app/core/sdk/http/hierarchie_list.service';
import { HierarchieList } from 'src/app/core/sdk/models/hierarchie-list';


type HideOrShowView = {
  viewAddHierarchie: boolean;
  viewUpdateHierarchie: boolean;
  viewListHierarchie: boolean;
};

@Component({
  selector: 'app-table-list-hierarchie',
  templateUrl: './table-list-hierarchie.component.html',
  styleUrls: ['./table-list-hierarchie.component.scss']
})
export class TableListHierarchieComponent implements OnInit{
  HierarchieListing : HierarchieList[] =[]

  @Output() sendEventValueViewLineHierarchie = new EventEmitter<HideOrShowView>();
  errMsg: any;
  totalRecords: any;

  constructor(private hierarchieListService: HierarchieListService){}
  ngOnInit(): void {
    this.showAllHierarchie();

  }

  showAllHierarchie(){
    this.hierarchieListService.getAllHierarchie().subscribe(
     
      (data) => {
        
        data.map((data: HierarchieList) => this.HierarchieListing.push(data));
        this.totalRecords = this.HierarchieListing.length;
      },
      (err) => {

      }
    )
  }




  redirectToAddNewHierarchie(){
      this.updateValueViewLineHierarchie(true,false,false);
  }


  updateValueViewLineHierarchie(valueviewAddHierarchie:boolean , valueviewUpdateHierarchie:boolean, valueViewTableListHierarchie:boolean){
    let hideOrShowView : HideOrShowView = {
      viewAddHierarchie:  valueviewAddHierarchie,
      viewUpdateHierarchie : valueviewUpdateHierarchie,
      viewListHierarchie: valueViewTableListHierarchie
    }
    this.sendEventValueViewLineHierarchie.emit(hideOrShowView)
  }
}

