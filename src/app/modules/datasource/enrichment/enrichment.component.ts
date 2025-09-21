import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { DataSourceFileService } from 'src/app/core/sdk/http/data_source_file.service';
import {TableColumn } from 'src/app/core/sdk/models/dataSource/data_source_file';
import { ToastService } from 'src/app/core/toast/toast.service';

@Component({
  selector: 'app-enrichment',
  templateUrl: './enrichment.component.html',
  styleUrls: ['./enrichment.component.scss']
})
export class EnrichmentComponent {



  loadingGetfileDetail:boolean= false ;
  loadingCreationTable:boolean= false ;

  form: FormGroup;
  selectedFile: File;
  error: string;

 propertyTypes = ["varchar","bigint","decimal","time","timestamp","date"]  

 tableColumns: TableColumn[];

 code_module = "comm"; //page tiitle attribute
  name_module = "Commission"; //page tiitle attribute
  title_page = "Enrichissement"; //page tiitle attribute

  constructor(private route: Router ,private formBuilder: FormBuilder ,private dataSourceFileService : DataSourceFileService ,  public toastService: ToastService) { 
    this.form = this.formBuilder.group({
      name_table: new FormControl('', [Validators.required]),
      fichier: new FormControl('', [Validators.required]),
    });
  }



  get f() {
    return this.form.controls;
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }
    onCancel() {
    
    }

    onSubmit() {

      this.tableColumns = [];

     this.loadingGetfileDetail = true ;
    const formData = new FormData();
    formData.append('name',this.form.value.name_table);
    formData.append('file', this.selectedFile);
    this.dataSourceFileService.getFileDetail(formData).subscribe(
      (resp)=>{
        this.tableColumns = Object.entries(resp.data).map(([name, type]) => ({ name, type }));
        this.loadingGetfileDetail = false ;
      },
      (err)=>{
        this.loadingGetfileDetail = false ;
        this.error =
        "Désolé ! L'opération demandée n'a pas été effectuée correctement, veuillez réessayer plus tard";

      }
    )

    
    }

    valider(){
 
      this.loadingCreationTable = true ;

      const objet = this.tableColumns.reduce((acc, element) => {
        acc[element.name] = element.type;
        return acc;
      }, {});
      const formData = new FormData();

      formData.append('name',this.form.value.name_table);
      formData.append('file', this.selectedFile);
      formData.append('columns', JSON.stringify(objet));

      this.dataSourceFileService.importFile(formData).subscribe(
        (resp)=>{

          this.loadingCreationTable = false ;
          this.toastService.show(
            `${this.form.value.name_table} a été  ajouté avec succes`,
            { classname: 'border border-success fw-bold', delay: 1000 }
          );
          this.route.navigate(['/data-source/']);
      } , 
      (err)=>{
        this.loadingCreationTable = false ;

      })
      
    }

}
