import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { Table } from 'primeng/table';
import { CandleService } from 'src/app/core/sdk/http/candle.service';
import { ManageTestService } from 'src/app/core/sdk/http/manage_test.service';
import { UserService } from 'src/app/core/sdk/http/user.service';
import { Test } from 'src/app/core/sdk/models/candle/controle';
import { ToastService } from 'src/app/core/toast/toast.service';

type HideOrShowView = {
  viewAdd: boolean;
  viewUpdate: boolean;
  viewTable: boolean;
};

@Component({
  selector: 'app-manage-tests-list',
  templateUrl: './manage-tests-list.component.html',
  styleUrls: ['./manage-tests-list.component.scss']
})
export class ManageTestsListComponent implements OnInit{
  @Output() sendEventValueViewControle = new EventEmitter<HideOrShowView>();
  ListTests :any;
  ListControles :any;
  controleItems : any;
  loadervisible : boolean = false;
  searchTerm: string;
  loading:boolean = true
  @ViewChild('dt') dt: Table | undefined
 
  constructor(private candleService : CandleService, private manageTestService : ManageTestService, public toastService: ToastService, public userService: UserService){

  }

  ngOnInit(): void {
    this.loadervisible = true
    this.controleItems = "all"
     this.getListTests();
     this.getListControles();
     this.loadervisible = false
  }

  selectControle(){
    this.loadervisible = true
    if(this.controleItems === "all" ){
      this.getListTests()
      this.loadervisible = false
    }
    else{
      this.getListTests_bycontrole(this.controleItems)
      this.loadervisible =false
    }
    
  }

  filterTest(){
    if(this.searchTerm){
      this.ListTests =  this.ListTests.filter(
        ctl => ctl.test_name.toLowerCase().includes(this.searchTerm.toLowerCase())
      )
    }
    

  }

  getListTests(){
    this.candleService.getListAllTests().subscribe(
      (data)=>{
        this.ListTests = data;
        this.loading = false
      }
    )
  }

  getListTests_bycontrole(ctl){
    this.candleService.getListTests_by_controle( Number(ctl)).subscribe(
      (data)=>{
        this.ListTests = data;
        this.loading =false
      }
    )
  }

  getListControles(){
    this.candleService.getListAllControles().subscribe(
      (data)=>{
        this.ListControles = data;
      }
    )
  }

  goToEditTest(item : Test){
    this.manageTestService.partagerObjet(item);
    this.updateValueView(false,true,false);
  }

  goToAddNewTest(){
    this.updateValueView(true,false,false);
  }

  onRemoveRule(id){
   
    this.candleService.deleteTest(id).subscribe(
      (res) => {
      
        this.toastService.show(`Le test supprimé avec succès`, {
          classname: 'border border-success fw-bold',
          delay: 1000,
        });
        this.getListTests()
      },
      (error) => {

      }
    );

  }

  filterGlobal($event: any, stringVal: any){
    if (this.dt) {
      this.dt.filterGlobal(($event.target as HTMLInputElement).value, stringVal);

    }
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
