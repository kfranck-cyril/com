import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { DataSourceResultService } from 'src/app/core/sdk/http/data_source_params.service';
import { DataSourceParams } from 'src/app/core/sdk/models/dataSource/data_source_params';
import { DataSourceResult } from 'src/app/core/sdk/models/dataSource/data_source_result';
import { ToastService } from 'src/app/core/toast/toast.service';

@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss']
})
export class AddComponent {
  form: FormGroup;

  error: string;

   listDBtypes = ["postgres","oracle","mysql"];

   code_module = "comm"; //page tiitle attribute
  name_module = "Commission"; //page tiitle attribute
  title_page = "Base de donnée"; //page tiitle attribute

  constructor(public toastService: ToastService,private formBuilder: FormBuilder , public service : DataSourceResultService , private route: Router) { 
    this.form = this.formBuilder.group({
      name: new FormControl('', [Validators.required]),
      dbtype: new FormControl('', [Validators.required]),
      dbname: new FormControl('', [Validators.required]),
      host: new FormControl('', [Validators.required]),
      port: new FormControl('', [Validators.required]),
      user: new FormControl('', [Validators.required]),
      password: new FormControl('', [Validators.required]),
      type_data_source: new FormControl('database'),
      description: new FormControl('', [Validators.required])
    });
  }



 
  get f() {
    return this.form.controls;
  }




   

    
  onSubmit() {

    let paramsData = {
      dbtype : this.form.value.dbtype ,
      dbname : this.form.value.dbname ,
      host : this.form.value.host ,
      port : this.form.value.port ,
      user : this.form.value.user ,
      password : this.form.value.password 
    }

    let paramsDataSource : DataSourceResult<DataSourceParams> = {
      name:this.form.value.name ,
      type_data_source:this.form.value.type_data_source,
      params:paramsData,
      description:this.form.value.description
    }

    this.service._add(paramsDataSource).subscribe(() => {
      localStorage.setItem("saveDataSource","saveDataSource")
      this.route.navigate(['/data-source/db/list']);
    }, error => {
      if(error.error && error.error.message) {
        this.error = error.error.message;
      } else {
        this.error = 'Désolé ! L\'opération demandée n\'a pas été effectuée correctement, veuillez réessayer plus tard';
      }
    });

       
    
    }
}
