import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { Table } from 'primeng/table';
import { CandleService } from 'src/app/core/sdk/http/candle.service';
import { ManageControleService } from 'src/app/core/sdk/http/manage_controle.service';
import { Controles } from 'src/app/core/sdk/models/candle/controle';
import { ToastService } from 'src/app/core/toast/toast.service';

type HideOrShowView = {
  viewAdd: boolean;
  viewUpdate: boolean;
  viewTable: boolean;
};

@Component({
  selector: 'app-manage-controles-list',
  templateUrl: './manage-controles-list.component.html',
  styleUrls: ['./manage-controles-list.component.scss']
})
export class ManageControlesListComponent implements OnInit{
  @Output() sendEventValueViewControle = new EventEmitter<HideOrShowView>();

  ListControles :any;
  searchTerm: string;
  loading:boolean = true
  @ViewChild('dt') dt: Table | undefined

  constructor(private candleService : CandleService, private manageControleService : ManageControleService,  public toastService: ToastService){

  }

  ngOnInit(): void {
     this.getListControles();
  }

  getListControles(){
    this.candleService.getListAllControles().subscribe(
      (data)=>{
        this.ListControles = data;
        this.loading = false
      }
    )
  }

  filterControle(){
    if(this.searchTerm){
      this.ListControles =  this.ListControles.filter(
        ctl => ctl.controle_name.toLowerCase().includes(this.searchTerm.toLowerCase())
      )
    }
    else{
      this.getListControles()
    }

  }

  filterGlobal($event: any, stringVal: any){
    this.dt!.filterGlobal(($event.target as HTMLInputElement).value, stringVal);
  }

  goToEditControle(item : Controles){
    this.manageControleService.partagerObjet(item);
    this.updateValueView(false,true,false);
  }

  goToAddNewControle(){
    this.updateValueView(true,false,false);
  }

  onRemoveRule(id){
   
    this.candleService.deleteControle(id).subscribe(
      (res) => {
   
        this.toastService.show(`Le contrôle supprimé avec succès`, {
          classname: 'border border-success fw-bold',
          delay: 1000,
        });
        this.getListControles()
      },
      (error) => {
       
  
      }
    );

  }

  updateValueView(valueviewAddControle:boolean , valueviewUpdateControle:boolean, valueViewTableListControle:boolean){

    let hideOrShowView : HideOrShowView = {
      viewAdd:  valueviewAddControle,
      viewUpdate : valueviewUpdateControle,
      viewTable: valueViewTableListControle
    }
    this.sendEventValueViewControle.emit(hideOrShowView)
  }
}
