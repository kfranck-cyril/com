import { Component, OnInit } from '@angular/core';
import { BaseService } from 'src/app/core/sdk/http/base.service';
import { CandleService } from 'src/app/core/sdk/http/candle.service';
import { ListeTypeFichierByControle } from 'src/app/core/sdk/models/candle/type_fichier_by_controle';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { TestOutput } from 'src/app/core/sdk/models/candle/control-info.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-rejouer-controle',
  templateUrl: './rejouer-controle.component.html',
  styleUrls: ['./rejouer-controle.component.scss']
})
export class RejouerControleComponent implements OnInit{

  lancerRejeuControleForm: FormGroup;
  
  controleChoosen : any;
  dateChoosen :any;
  controleList : any[] = [];
  visible: boolean = false;
  searchvisibility : boolean = false;
  typeListFichiersByContole: any[] = [];
  controleChoosenFileEntry:any;
  messages: any[] =[];
  fileName: string;
  fileType: string;
  file: File;
  fileTypeRequired: any[] = [
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-excel'
  ];
  fileTypeAccepted:boolean;

  controleTestsArray :TestOutput[] = [];

  code_module = "candle"; //page tiitle attribute
  name_module = "Candle"; //page tiitle attribute
  title_page = "Rejouer un contrôle"; //page tiitle attribute

  constructor(
    private controleService: CandleService,
    private baseService: BaseService,
    private fb: FormBuilder,
    private router: Router){
      this.lancerRejeuControleForm = this.fb.group({
        fieldsets: this.fb.array([])
      });
    }

  ngOnInit(): void {
   this.controleChoosen = "all";
   this.getControles();
   this.getTypeFichiers_By_Controle();
   
  }

  getControles(){

    this.controleService.getListAllControles().subscribe(
      (data) => {
        this.controleList = data;
      },
      (err) => {}
    );
  }

  getControleTests(){
    this.controleService.findControlInfo().subscribe(
      (data) => {
        data[0].resultats_tests.forEach(
          (res)=>{
            res.test_output.forEach((test)=>{
              this.controleTestsArray.push(test);
            }) 
        });
      },
      (err) => {}
    );
  }

  search_for_rejeu_controle(){
    if(this.controleChoosen && this.controleChoosen !== 'all' && this.dateChoosen){
      this.searchvisibility = true;
      this.getControleTests();
    }
  }

  showDialog(){
    this.visible = true;
  }

  showDate(date){
    return this.baseService.slashDate(date);
  }


  //verification des fichiers et fonctions de lancement de rejeu
  get fieldsets() {
    return this.lancerRejeuControleForm.get('fieldsets') as FormArray;
  }
  addFieldset() {
    const fieldset = this.fb.group({
      controleFiletype: ['',Validators.required],
     
      controleFile: ['']
    });
    this.fieldsets.push(fieldset);
  }



  removeFieldset(index: number) {
    this.fieldsets.removeAt(index);
  }

  searchFileTypeRse(type): boolean{
    const searchFileType = this.fileTypeRequired.find((element) => element == type);
    const resultSearchFileType = searchFileType ? true : false;
    this.fileTypeAccepted = resultSearchFileType;
  
    return this.fileTypeAccepted
  }
  onChangeTypeFileChoosen(){
    this.messages = [];
  }
  onFileSelected(event) {

    this.file = event.target.files[0];
    this.fileName = this.file.name;
    this.fileType = this.file.type;
    this.searchFileTypeRse(this.fileType);
    this.messages = [];    
  }
  getTypeFichiers_By_Controle(){
    this.controleService.getListTypeFichiers_By_Controle().subscribe(
      (data) => {data.map((data: ListeTypeFichierByControle) => this.typeListFichiersByContole.push(data));},
      (err) => {}
    );
  }
  lancer_rejeu_controle(){

    this.router.navigate(['/candle/rejeu-controle/1']);
    
  }


}
