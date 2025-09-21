export interface RootHomologation {
    took: number
    timed_out: boolean
    _shards: Shards
    hits: Hits
  }
  
  export interface Shards {
    total: number
    successful: number
    skipped: number
    failed: number
  }
  
  export interface Hits {
    total: number
    max_score: number
    hits: HitHomologation[]
  }
  
  export interface HitHomologation {
    _index?: string
    _type?: string
    _id: string
    _score?: number
    _source: SourceHomologation
  }
  
  export interface SourceHomologation {
    id_nomad: string
    msisdn_nomad: string
    first_name_nomad: string
    last_name_nomad: string
    statut_dossier_nomad: string
    type_piece_nomad: string
    numero_piece_nomad: string
    nom_agent_nomad: string
    creation_date_nomad: string
    creation_date_idbase?: string
    phone_num_idbase: string
    lastname_idbase?: string
    firstname_idbase?: string
    birthdate_idbase: string
    birthplace_idbase?: string
    status_numero_idbase?: string
    status_dossier_idbase?: string
    numero_piece_idbase?: string
    description_idbase?: string
    date_etablissement_idbase: string
    lieu_etablissement_idbase?: string
    date_expiration_idbase: string
    is_valid: string
    motif_rejet: string
    is_checked: boolean 
    is_verified:string
  //  is_checkbox_checked: boolean
  }
  

  export interface Bucket {
    key: string
    doc_count: number
  }