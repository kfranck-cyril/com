import { SecondaryDataSource } from "./secondary_data_source"


export interface PrincipalDatasource {
    id?:number ;
    data_source_id:number;
    data_source_name: string ;
    source_table_name: string ;
    secondary_data_source: SecondaryDataSource[]
  }

 export  type InfoPrimaryDataSource ={
    data_source_id:string ;
    source_table_name:string;
  }