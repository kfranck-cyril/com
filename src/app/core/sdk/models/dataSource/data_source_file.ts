


export interface FileDetail {

    name:string ;
    file:any ;
}



export interface RootFileDetail {
    data: TableColumn 
    table_name: string ;
    table_exist: boolean
    message: string
  }
  
  export interface TableColumn {
    name: string;
    type: string;
  }


    export interface ImportFile {
    name: string;
    file: string;
    columns:string ;
  }