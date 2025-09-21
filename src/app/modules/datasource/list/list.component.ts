import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { DataSourceResultService } from 'src/app/core/sdk/http/data_source_params.service';
import { DataSourceInfos } from 'src/app/core/sdk/models/dataSource/data_source_infos';
import { DataSourceResult } from 'src/app/core/sdk/models/dataSource/data_source_result';
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import { SwalComponent } from '@sweetalert2/ngx-sweetalert2';
import { ToastService } from 'src/app/core/toast/toast.service';
import { UserService } from 'src/app/core/sdk/http/user.service';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent implements OnInit{

  dataSourceResults$: Observable<DataSourceResult<DataSourceInfos>[]>;
  total: Observable<number>;

  @ViewChild('deleteSwal')
  public readonly successSwal!: SwalComponent;

  code_module = "comm"; //page tiitle attribute
  name_module = "Commission"; //page tiitle attribute
  title_page = "Data Source"; //page tiitle attribute
  show_default_password : boolean = true
  show_true_password : boolean = false



  constructor(public userService: UserService,public toastService: ToastService , public service: DataSourceResultService, private route: Router , private modalService: NgbModal) {
    this.dataSourceResults$ = service._dataSourceInfos;
    this.total = service._total;
  }



  ngOnInit(): void {
    if (localStorage.getItem("saveDataSource")) {
      setTimeout(() => this.toastService.show('Element supprimé avec success', { classname: 'border border-success fw-bold', delay: 100000 }));
      

    }
      localStorage.removeItem("saveDataSource");



  }

  onHideShowPassword(){
    if(this.show_default_password === false){
      this.show_default_password = true
      this.show_true_password = false
    }
    else{
      this.show_default_password = false
      this.show_true_password = true
    }

  }


  public removeDataSource(id): void {

      this.service._delete(id).
      subscribe(() =>  {
        this.toastService.show('Element supprimé avec success', { classname: 'border border-success fw-bold', delay: 100000 });   

      },
      err => {
      
       
      });
  }


  redirectToAddDataSourceDataBase() {
    this.route.navigate(['/data-source/add']);
  }

  redirectToEnrichmentDataSource() {
    this.route.navigate(['/data-source/enrichment']);
  }


}
