import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CandleService } from 'src/app/core/sdk/http/candle.service';
import { Control } from 'src/app/core/sdk/models/candle/controle';
import { SwalComponent } from '@sweetalert2/ngx-sweetalert2';

type HideOrShowView = {
  viewAdd: boolean;
  viewUpdate: boolean;
  viewTable: boolean;
};

@Component({
  selector: 'app-manage-controles-add',
  templateUrl: './manage-controles-add.component.html',
  styleUrls: ['./manage-controles-add.component.scss']
})
export class ManageControlesAddComponent implements OnInit{
  @Output() sendEventValueViewControle = new EventEmitter<HideOrShowView>();
  ajoutForm: FormGroup;

  @ViewChild('confirmSwal')
  public readonly confirmSwal!: SwalComponent;

  constructor(private fb: FormBuilder, private candleService : CandleService){}

  controle : Control = {
    controle_name: "",
    reference: "",
    description: "",
    frequence: ""
  }

  ngOnInit(): void {
     this.validateChamps()
  }

  validateChamps(){
    this.ajoutForm = this.fb.group({
      champ1: ['', Validators.required],
      champ2: ['', Validators.required],
      champ3: ['', Validators.required],
      champ4: ['', Validators.required]
    });
  }

  addControle(){
    if(this.controle.frequence !== 'all'){
      this.candleService.addControle(this.controle).subscribe(
        (res)=>{
          this.redirectListControles()
          this.confirmSwal.fire();
        },
        (err)=>{
        }
      )
    }
  }

  redirectListControles() {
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
