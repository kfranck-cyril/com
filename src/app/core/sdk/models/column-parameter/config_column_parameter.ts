



export interface ConfigColumn {

    product_line: number,
    source_type :string;
    params :ParamsConfigColumn ;
}



export interface ParamsConfigColumn {
    colone_parametrable:string ;
    type_column:string ;
    connexion_name?:string ;
    table_name?:string ;
    column_source?:string ;
    valeurs:string;
}