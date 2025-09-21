export interface RootGridJson {
    id: number
    grid_json: GridJson
    product_line: number
    active: boolean
  }
  
  export interface GridJson {
    data: GridRow[]
  }
  
  export interface GridRow {
    inf: number
    sup: number
    commission: number
  }


  export interface AddGridRow {
    id_grid:number
    inf: number
    sup: number
    commission: number
  }