import { Component, OnInit } from '@angular/core';
import { DialogService, DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Observable } from 'rxjs';
import { HomologationDetailService } from 'src/app/core/sdk/http/homologation_detail.service';
import { DataHomologation } from 'src/app/core/sdk/models/homologation/homogation_result.model';

@Component({
  selector: 'app-confirm',
  templateUrl: './confirm.component.html',
  styleUrls: ['./confirm.component.scss'],
  providers: [DialogService]
})
export class ConfirmComponent implements OnInit{

  inputMotif : string ="";
  idNomad:string ;
  action:string;
  startDate: string ;
  endDate: string ;
  msisdn : string;
  complianceCriteria : string ;

  startDateFormat:string ;
  endDateFormat:string ;
  selectComplianceCriteria : string ;

  datahomologations: Observable<DataHomologation[]>;
  homologationModel: DataHomologation;
  total: Observable<number>;
  perform : Observable<number>;

  pageNumber:number ;

  constructor(
    public dialogService: DialogService,
    private ref: DynamicDialogRef,
    private config: DynamicDialogConfig , 
    private homologationDetailService:HomologationDetailService , 
) {}


ngOnInit(): void {

  this.idNomad = this.config.data.idNomad;
  this.action = this.config.data.action;

  this.startDate = this.config.data.startDate;
  this.endDate = this.config.data.endDate;
  this.msisdn = this.config.data.msisdn;
  this.selectComplianceCriteria = this.config.data.complianceCriteria;
  this.pageNumber = this.config.data.pageNumber ;

  this.startDateFormat = this.homologationDetailService.formatModelDate(this.startDate)
      this.endDateFormat = this.homologationDetailService.formatModelDate(this.endDate)

      if (this.startDateFormat.length==0) {
  
        this.startDateFormat = " "
      }
      if (this.endDateFormat=="") {
        this.endDateFormat=""
      }
      if (this.msisdn=="") {
        this.msisdn=""
      }
      if ( this.selectComplianceCriteria ==undefined ) {
        this.selectComplianceCriteria="";
      }

}

updateIsValue(){

  const dataBody = {"is_verified":this.action , "motif": this.inputMotif}
 this.homologationDetailService.updateIsVerifiedValue(this.idNomad, dataBody).subscribe(
  (resp :any)=>{
     
    this.ref.close(this.action)
    
  }
 )
}

/*searchWithDate(startDate, endDate, page, msisdn, compliant) {
  this.homologationDetailService._startDate = startDate
  this.homologationDetailService._endDate = endDate
  this.homologationDetailService._compliance = compliant,
  this.homologationDetailService._msisdn = msisdn,
  this.homologationDetailService._page = page
  this.homologationDetailService.makeSearch()
  this.datahomologations = this.homologationDetailService._dataHomologations;
  this.total = this.homologationDetailService._total;
  this.perform = this.homologationDetailService._perform;
}*/


closeDialog(){
  this.ref.close("no_action");

}
}
