import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CandleService } from 'src/app/core/sdk/http/candle.service';
import { ManageTestService } from 'src/app/core/sdk/http/manage_test.service';
import { Test, test } from 'src/app/core/sdk/models/candle/controle';

type HideOrShowView = {
  viewAdd: boolean;
  viewUpdate: boolean;
  viewTable: boolean;
};

@Component({
  selector: 'app-manage-tests-update',
  templateUrl: './manage-tests-update.component.html',
  styleUrls: ['./manage-tests-update.component.scss']
})
export class ManageTestsUpdateComponent implements OnInit{
  @Output() sendEventValueViewControle = new EventEmitter<HideOrShowView>();
  test : Test
  testToUpdate : test
  modifForm: FormGroup;
  ListControles :any;

  constructor(private fb: FormBuilder, private candleService : CandleService, private manageTestService : ManageTestService){}

  
  ngOnInit(): void {
    this.manageTestService.obtenirObjetPartage().subscribe(
      objet => {
        this.test = objet
      }
    )
    this.validateChamps()
    this.getListControles()
  }

  validateChamps(){
    this.modifForm = this.fb.group({
      champ1: ['', Validators.required],
      champ2: ['', Validators.required],
      champ3: ['', Validators.required],
    
    });
  }

  getListControles(){
    this.candleService.getListAllControles().subscribe(
      (data)=>{
        this.ListControles = data;
      }
    )
  }

  updateTest(){
    this.candleService.updateTest(this.test).subscribe(
      (res)=>{
        this.redirectListTests()
      },
      (err)=>{
      }
    )
  }

  redirectListTests() {
    this.updateValueView(false, false, true);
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
