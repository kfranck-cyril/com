import { Component, OnInit } from '@angular/core';
import { FormBuilder} from '@angular/forms';
import { DialogService, DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { LoadingService } from 'src/app/core/loading/loading.service';
import { HomologationDetailDxcService } from 'src/app/core/sdk/http/homologation-detail-dxc.service';


@Component({
  selector: 'app-confirm',
  templateUrl: './confirm.component.html',
  styleUrls: ['./confirm.component.scss'],
  providers: [DialogService]
})
export class ConfirmComponent implements OnInit {

  res_id: string;
  action: string;
  inputMotif: string = "";
  // ************************** test  ************************
  // form:FormGroup
  // motifTest=['Absence de Pièce', 'Mauvaise Photo', 'Pièce Partiellement Numérisée', 'Identité Différente', 'Pièce Illisible', 'Pièce Non Conforme', 'Mineur', 'Absence de Photo']
  // **************************************************
  tableMotifs = []
  motifs=[
    { name: 'Absence de Pièce', value: 'absence de piece' },
    { name: 'Mauvaise Photo', value: 'mauvaise photo' },
    { name: 'Pièce Partiellement Numérisée', value: 'piece partiellement numerisee' },
    { name: 'Identité Différente', value: 'identite differente' },
    { name: 'Pièce Illisible', value: 'piece illisible' },
    { name: 'Pièce Non Conforme', value: 'piece non conforme' },
    { name: 'Mineur', value: 'mineur' },
    { name: 'Absence de Photo', value: 'absence photo' }
  ]

  constructor(
    private fb: FormBuilder,
    public loadingService: LoadingService,
    public dialogService: DialogService,
    private ref: DynamicDialogRef,
    private config: DynamicDialogConfig, public homologationDetailDxcService: HomologationDetailDxcService) {
      
  }

  ngOnInit(): void {

    // **************************************************
    // this.form = this.fb.group({
    //   meals:this.fb.array([
    //     [false],
    //     [false],
    //     [false],
    //     [false],
    //     [false],
    //     [false],
    //     [false],
    //     [false]
    //   ]),
    // });
    // **************************************************
    this.res_id = this.config.data.res_id;
    this.action = this.config.data.action;

    console.log("res_id",  this.res_id);
    console.log("action",  this.action);


  }

  updateIsValue() {


  
    let commentaire  = this.tableMotifs
   
    
    console.log('commentaire', commentaire);
    

    let is_verified = this.action;
    let res_id = this.res_id;
    const updateData$ = this.homologationDetailDxcService._updateData({  res_id, is_verified, commentaire });




    this.loadingService.showLoaderUntilCompleted(updateData$)
      .subscribe((res) => {

        this.ref.close(this.action);

      });
  }

  closeDialog() {
    this.ref.close("no_action");

  }

  onCheckboxChange(event: Event, value: string) {
    const checkbox = event.target as HTMLInputElement;
    if (checkbox.checked) {
      this.tableMotifs.push(value);
    } else {
      const index = this.tableMotifs.indexOf(value);
      if (index > -1) {
        this.tableMotifs.splice(index, 1);
      }
    }
  }

  isButtonDisabled(): boolean {
    return this.tableMotifs.length === 0;
  }

  isChecked(value: string): boolean {
    return this.tableMotifs.includes(value);
  }

}
