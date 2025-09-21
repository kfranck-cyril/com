import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Observable } from 'rxjs';
import { HomologationDetailDxcService } from 'src/app/core/sdk/http/homologation-detail-dxc.service';
import { GetFileUlsModel } from 'src/app/core/sdk/models/homologation/get_file_urls.model';


@Component({
  selector: 'app-modal-dxc-piece',
  templateUrl: './modal-dxc-piece.component.html',
  styleUrls: ['./modal-dxc-piece.component.scss']
})
export class ModalDxcPieceComponent implements OnInit{

  public pieceUrl: string;

  getFileUls$: Observable<GetFileUlsModel>;

  pdfBase64: any ; // Votre chaîne base64 ici
 
  
  constructor(private sanitizer: DomSanitizer ,public homologationDetailDxcService:HomologationDetailDxcService,  public ref: DynamicDialogRef, @Inject(DynamicDialogConfig) public config: DynamicDialogConfig) 
  {
    this.pieceUrl = config.data?.piece_url;
   
    
  }
  ngOnInit(): void {
    this.homologationDetailDxcService.findFileurls(this.config.data.res_id).subscribe()
    this.getFileUls$ = this.homologationDetailDxcService.fileUrlsObs$
    

    this.getFileUls$.subscribe((res)=>{
      const url = 'data:application/pdf;base64,' + res?.pdf_base64 + '#toolbar=0&navpanes=0';
      console.log("url ==>", url);
    

    })
  }

}
