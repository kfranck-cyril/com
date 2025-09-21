import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CandleService } from 'src/app/core/sdk/http/candle.service';
import {test } from 'src/app/core/sdk/models/candle/controle';

type HideOrShowView = {
  viewAdd: boolean;
  viewUpdate: boolean;
  viewTable: boolean;
};

@Component({
  selector: 'app-manage-tests-add',
  templateUrl: './manage-tests-add.component.html',
  styleUrls: ['./manage-tests-add.component.scss']
})
export class ManageTestsAddComponent implements OnInit {
  @Output() sendEventValueViewControle = new EventEmitter<HideOrShowView>();
  test : test = {
    test_name : "",
    controle : 0,
    description: ""
  }

  ajoutForm: FormGroup;
  ListControles :any;

  constructor(private fb: FormBuilder, private candleService : CandleService){}

  ngOnInit(): void {
    this.getListControles()
    this.validateChamps()
  }

  validateChamps(){
    this.ajoutForm = this.fb.group({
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

  addTest(){
    this.candleService.addTest(this.test).subscribe(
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
