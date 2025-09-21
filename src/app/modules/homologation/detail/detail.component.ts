import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { HomologationDetailService } from 'src/app/core/sdk/http/homologation_detail.service';
import { DataHomologation } from 'src/app/core/sdk/models/homologation/homogation_result.model';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { ConfirmationService, Message, MessageService } from 'primeng/api';
import { ConfirmComponent } from '../confirm/confirm.component';
@Component({
  selector: 'app-detail',
  templateUrl: './detail.component.html',
  styleUrls: ['./detail.component.scss'] ,
  providers: [ ConfirmationService , DialogService , MessageService]
})
export class DetailComponent implements OnInit {


  public model1;
  public model2;
  msisdn: string="";
  selectComplianceCriteria: string;
  messages: Message[] | undefined;

  dateToday = new Date();
  datahomologations: Observable<DataHomologation[]>;
  homologationModel: DataHomologation;
  total: Observable<number>;
  perform : Observable<number>;

  pageNumber : number = 1 ;

  code_module = "hmlg"; //page tiitle attribute
  name_module = "Homologation"; //page tiitle attribute
  title_page = "Dashboard"; //page tiitle attribute

  selectedRowIndex: number = 0;
  startDateFormat = this.homologationDetailService.formatDate(this.dateToday);
  endDateFormat = this.homologationDetailService.formatDate(this.dateToday);

  dropdown_value = [{ label: "Tous les status", code: "all" },
  { label: "Statut non conforme", code: "no_conform" },
  { label: "Statut conforme", code: "conform" }
  ]

  ref: DynamicDialogRef | undefined;

  constructor(private messageService: MessageService ,  public homologationDetailService: HomologationDetailService , public dialogService: DialogService,) {

  }

  ngOnInit(): void {


    this.messages = [{ severity: 'success', summary: 'Ligne modifié avec succéss' }];

    this.searchWithDate("20230301", "20230303", 1, "", "");



    this.datahomologations.subscribe(
      (res) => {
        this.homologationModel = res[0];
      }
    )
  }

  searchWithDate(startDate, endDate, page, msisdn, compliant) {
    this.homologationDetailService._startDate = startDate
    this.homologationDetailService._endDate = endDate
    this.homologationDetailService._compliance = compliant
      this.homologationDetailService._msisdn = msisdn
      this.homologationDetailService._page = page

    this.homologationDetailService.makeSearch()
    this.datahomologations = this.homologationDetailService._dataHomologations;
    this.total = this.homologationDetailService._total;
    this.perform = this.homologationDetailService._perform;
  }

  updateData(action:string , idNomad:string ){

    let header ="";

    if (action=="confirmer") {

      header="Voulez vous confirmer le resultat ?"
      
    } else if(action=="rejeter"){
      
      header="Voulez vous rejeter le resultat ?"
    }

    


    this.ref =  this.dialogService.open(ConfirmComponent, {
      data: {
        idNomad: idNomad , 
        action : action ,
        startDate:this.model1,
        endDate: this.model2 , 
        msisdn : this.msisdn,
        complianceCriteria : this.selectComplianceCriteria ,
        pageNumber : this.pageNumber
    },
        header: header,
        width: '40%',
        contentStyle: { overflow: 'auto' },
        baseZIndex: 10000,
        maximizable: true
    }); 
    
    
    this.ref.onClose.subscribe((resp: any) => {

      if (resp=="confirmer" || resp=="rejeter") {
      
        setTimeout(() => {
      
          this.searchWithDate(this.startDateFormat, this.endDateFormat, this.pageNumber, this.msisdn, this.selectComplianceCriteria)

        }, 1000);


      this.messageService.add({ severity: 'success', summary: 'Ligne modifié avec succéss' });
    


      }

  });

  }

  onRowClick(datahomologation: DataHomologation, rowIndex: number) {

    this.homologationModel = datahomologation;
    this.selectedRowIndex = rowIndex; // Mettez à jour l'index de la ligne sélectionnée
  }


  filterByDate() {

      this.startDateFormat = this.homologationDetailService.formatModelDate(this.model1)
      this.endDateFormat = this.homologationDetailService.formatModelDate(this.model2)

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

    this.searchWithDate(this.startDateFormat,this.endDateFormat , 1 , this.msisdn , this.selectComplianceCriteria)


  }

  onSelectChange(event: any) {

    this.selectComplianceCriteria = event.target.value;
  }

  pageChange(page: number) {

    this.pageNumber = page ;
    this.searchWithDate(this.startDateFormat, this.endDateFormat, page, this.msisdn, this.selectComplianceCriteria)



  }


}
