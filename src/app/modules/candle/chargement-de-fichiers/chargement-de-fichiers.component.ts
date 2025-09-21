import { Component, OnInit } from '@angular/core';
import { MessageService } from 'primeng/api';
import { CandleService } from 'src/app/core/sdk/http/candle.service';
import { ListeTypeFichierByControle } from 'src/app/core/sdk/models/candle/type_fichier_by_controle';

interface Message {
  type: string;
  text: string;
}

@Component({
  selector: 'app-chargement-de-fichiers',
  templateUrl: './chargement-de-fichiers.component.html',
  styleUrls: ['./chargement-de-fichiers.component.scss'],
  providers: [MessageService]
})
export class ChargementDeFichiersComponent implements OnInit{
  controleList: any[] = [];
  typeListFichiersByContole: any[] = [];
  messages: Message ;
  controleChoosen:any[]=[];
  //controleChoosen:any;
  controleChoosenFileEntry:any;

  code_module = "candle"; //page tiitle attribute
  name_module = "Candle"; //page tiitle attribute
  title_page = "Charger les fichiers"; //page tiitle attribute

  fileName: string;
  fileType: string;
  files: File[];
  file: File;
  fileTypeRequired: any[] = [
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-excel'
  ];
  fileTypeAccepted:boolean;


  constructor(
    private controleService: CandleService){}
  
  ngOnInit(): void {
 
    this.getTypeFichiers_By_Controle();
    
  }



onFileSelected(event) {
 
  this.file = event.target.files[0];
  this.fileName = this.file.name;
  this.fileType = this.file.type;
  this.searchFileTypeRse(this.fileType);
  this.messages = {
    type: "",
    text: ""
  };
 
  
}

searchFileTypeRse(type): boolean{
  const searchFileType = this.fileTypeRequired.find((element) => element == type);

  const resultSearchFileType = searchFileType ? true : false;
  this.fileTypeAccepted = resultSearchFileType;

  return this.fileTypeAccepted
}

onChangecontroleChoosen(){
  this.messages = {
    type: "",
    text: ""
  };
}

onChangeTypeFileChoosen(){
  this.messages = {
    type: "",
    text: ""
  };
  this.getControles();
}

upload(){
    this.controleChoosen = [];
    let checkboxes= document.querySelectorAll('input[name="controleitem"]:checked');
    checkboxes.forEach((checkbox) => {
      this.controleChoosen.push(checkbox['value']);
    })


    if(this.file && this.searchFileTypeRse(this.fileType) === true && this.controleChoosen && this.controleChoosenFileEntry){
      this.messages = {
        type: "success",
        text: "Fichier uploadé"
      };

    }
    else{

      this.messages = {
        type: "danger",
        text: "Fichier non uploadé"
      };
    }

  
}

  getControles(){
    this.controleService.getListAllControles().subscribe(
      (data) => {
        this.controleList = data;
      },
      (err) => {}
    );
  }

  getTypeFichiers_By_Controle(){
    this.controleService.getListTypeFichiers_By_Controle().subscribe(
      (data) => {data.map((data: ListeTypeFichierByControle) => this.typeListFichiersByContole.push(data));},
      (err) => {}
    );
  }

}
