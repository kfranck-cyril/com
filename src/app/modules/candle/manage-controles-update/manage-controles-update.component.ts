import { Component, EventEmitter, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CandleService } from 'src/app/core/sdk/http/candle.service';
import { ManageControleService } from 'src/app/core/sdk/http/manage_controle.service';
import { Control, Controles } from 'src/app/core/sdk/models/candle/controle';

type HideOrShowView = {
  viewAdd: boolean;
  viewUpdate: boolean;
  viewTable: boolean;
};

@Component({
  selector: 'app-manage-controles-update',
  templateUrl: './manage-controles-update.component.html',
  styleUrls: ['./manage-controles-update.component.scss']
})
export class ManageControlesUpdateComponent implements OnInit  {
  @Output() sendEventValueViewControle = new EventEmitter<HideOrShowView>();
  controle : Controles
  controleToUpdate : Control
  modifForm: FormGroup;

  
  constructor(private fb: FormBuilder, private candleService : CandleService, private manageControleService : ManageControleService){}



  ngOnInit(): void {
    this.manageControleService.obtenirObjetPartage().subscribe(
      objet => {
        this.controle = objet

      }
    )
    this.validateChamps()
  }

  validateChamps(){
    this.modifForm = this.fb.group({
      champ1: ['', Validators.required],
      champ2: ['', Validators.required],
      champ3: ['', Validators.required],
      champ4: ['', Validators.required]
    });
  }

  updateControle(){

    if(this.controle.frequence !== 'all'){
      
      this.candleService.updateControle(this.controle).subscribe(
        (res)=>{
    
          this.redirectListControles()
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
