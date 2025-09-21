export interface RootHomologation {
    current_page: number
    page_size: number
    total_size: number
    perform : number 
    datas: DataHomologationFrauders[]
  }
  
  export interface DataHomologationFrauders {
    login_recruteur: string,
    ratio: number,
    total_recrutements: number,
    invalid_recrutements: number
  }

  export interface DataHomologationDossier {
    total_dossiers: number,
    dossiers_valides: number,
    dossiers_invalides: number
  }

  export interface DataHomologationGlobalPerfom {
    global_perfom: number,
  }
