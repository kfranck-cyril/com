import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ConfirmationService, Message, MessageService } from 'primeng/api';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Observable, switchMap } from 'rxjs';
import { HomologationUserDxc } from 'src/app/core/sdk/models/homologation/homogation_result.model';
import { ModalDxcPieceComponent } from '../modal-dxc-piece/modal-dxc-piece.component';
import { HomologationDetailDxcService } from 'src/app/core/sdk/http/homologation-detail-dxc.service';
import { ConfirmComponent } from '../confirm/ConfirmComponent';
import { GetFileUlsModel } from 'src/app/core/sdk/models/homologation/get_file_urls.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  providers: [DialogService, ConfirmationService, MessageService] 
})
export class DashboardComponent implements OnInit{

  constructor(private messageService: MessageService, public dialogService: DialogService, private fb: FormBuilder, public homologationDetailDxcService:HomologationDetailDxcService,
    
  ) {}


  ref: DynamicDialogRef | undefined;
  // ***********
  getFileUls$: Observable<GetFileUlsModel>;
  public pieceUrl: string;
  pdfBase64: any ;
  // ************

  code_module = "hmlg"; 
  name_module = "Homologation"; 
  title_page = "Dashboard"; 
  messages: Message[] | undefined;
  filterHomologationForm: FormGroup;
  total: Observable<number>;
  dateToday = new Date();
  dropdown_value = [
    { label: "Tous les statuts", code: "all" },
    { label: "Statut non conforme", code: "no_conform" },
    { label: "Statut conforme", code: "conform" }
  ]
  
  startDate: any  = 20240710 //  
  endDate: any = 20240710
  compliant:string =""
  search =""
  pageNumber:number = 1
  homologationUsers$:Observable<HomologationUserDxc[]>
  totalHomologationUsers$:Observable<number>
  performHomologationUsers$:Observable<number>
  loaderHomologationUser$:Observable<boolean>
  homologationModel: HomologationUserDxc  
  selectedDataHomologation: HomologationUserDxc 


  ngOnInit(): void {
    
    
    const today = new Date().toISOString().split('T')[0];
    console.log("today", today);
    
    this.filterHomologationForm = this.fb.group({
      searchInput: [''],
      startDatePicker: [today],
      endDatePicker: [today],
      selectComplianceCriteria: ['all']
    });

    
    this.filterHomologationForm.controls.searchInput.valueChanges.pipe(
      switchMap(
        (el:any)=>{
          this.search = el
          console.log("this.search =>", this.search); 
          return this.homologationDetailDxcService.findAllHomologationDetail(this.startDate, this.endDate, this.search, this.pageNumber, this.compliant)
        
        }
      )
    ).subscribe()

    this.startDate = this.transformDate(this.filterHomologationForm.value.startDatePicker)
    console.log("this.startDate", this.startDate);
    this.endDate = this.transformDate(this.filterHomologationForm.value.endDatePicker)
    console.log("this.endDate", this.endDate);

    this.homologationDetailDxcService.findAllHomologationDetail(this.startDate, this.endDate, this.search, this.pageNumber, this.compliant).subscribe()//firstname motif this.endDate,

    this.homologationUsers$ = this.homologationDetailDxcService.homologationUserObs$

    this.totalHomologationUsers$ = this.homologationDetailDxcService.totalObs$
    this.performHomologationUsers$ = this.homologationDetailDxcService.performObs$
    this.loaderHomologationUser$ = this.homologationDetailDxcService.loaderObs$
  
  }



  loadHomologationUser(event){
    this.pageNumber = (event.first / event.rows) + 1
    this.homologationDetailDxcService.findAllHomologationDetail(this.startDate, this.endDate, this.search, this.pageNumber, this.compliant).subscribe()
    
  }

  onSelectChange(event: any) {
    this.compliant = event.target.value;
    this.homologationDetailDxcService.findAllHomologationDetail(this.startDate, this.endDate, this.search, this.pageNumber, this.compliant).subscribe()//
    this.homologationUsers$ = this.homologationDetailDxcService.homologationUserObs$
   
  }

  
  selectUser(datahomologation: HomologationUserDxc) {
    this.homologationModel = datahomologation;
    console.log("this.homologationModel", this.homologationModel);
    
    console.log(this.homologationModel.res_id);
    
    this.selectedDataHomologation = datahomologation;
    this.homologationDetailDxcService.findFileurls(this.homologationModel.res_id).subscribe()
    this.getFileUls$ = this.homologationDetailDxcService.fileUrlsObs$
    this.getFileUls$.subscribe((res)=>{
      const url = 'data:application/pdf;base64,' + res?.pdf_base64 + '#toolbar=0&navpanes=0';
      console.log("url ==>", url); 


      

    })

  }

  filter(){
    let formValues = this.filterHomologationForm.value;
    let formatStartDate =  this.transformDate(formValues.startDatePicker)
    let formatEndDate =  this.transformDate(formValues.endDatePicker)
    
    this.startDate = formatStartDate
    console.log("this.startDate", this.startDate);
    this.endDate = formatEndDate
    console.log("this.endDate", this.endDate);
    
    this.loaderHomologationUser$ = this.homologationDetailDxcService.loaderObs$
    this.homologationDetailDxcService.findAllHomologationDetail(this.startDate, this.endDate,  this.search, this.pageNumber, this.compliant).subscribe()
    
  }


  updateData({is_verified, res_id}){

    
    if (this.selectedDataHomologation) {
      const userName = this.selectedDataHomologation.lastname; 
      console.log("userName", userName);
      let header ="";
  
      if (is_verified=="confirmer") {
        console.log("res_id confirmer ==>", res_id);

        header=`Voulez vous confirmer le resultat de ${userName}?`
        
      } else if(is_verified=="rejeter"){
        console.log("res_id rejeter==>", res_id);
        
        header=`Voulez vous rejeter le resultat de ${userName}?`
      }
  
      this.ref =  this.dialogService.open(ConfirmComponent, {
        data: {
          action : is_verified ,
          res_id: res_id , 
      },
          header: header,
          width: '60%',
          contentStyle: { overflow: 'auto' },
          baseZIndex: 10000,
          maximizable: false
      }); 
  
  
      this.ref.onClose.subscribe((resp: any) => {
  
        if (resp=="confirmer" || resp=="rejeter") {
        
          setTimeout(() => {
        
            this.homologationDetailDxcService.findAllHomologationDetail(this.startDate, this.endDate, this.search, this.pageNumber, this.compliant).subscribe()
  
  
          }, 1000);
  
  
        this.messageService.add({ severity: 'success', summary: 'Ligne modifié avec succéss' });
  
  
  
        }
  
      });
      
    } 
  
    

  }
  
  show(res_id) {
    console.log('show() method called', res_id);
    this.ref = this.dialogService.open(ModalDxcPieceComponent, {
      data: {
        res_id: res_id , 
       
    },
        header: 'Affichage de l\'image et de la pièce',
        width: '70%',
        contentStyle: { overflow: 'auto' },
        baseZIndex: 10000,
        maximizable: true
    });


  }

 
  transformDate(dateString) {
    return dateString.replace(/-/g, "");
  }

}
