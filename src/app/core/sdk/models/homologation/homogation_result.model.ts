export interface RootHomologation {
    current_page: number
    page_size: number
    total_size: number
    perform : number 
    datas: DataHomologation[]
  }
  
  export interface DataHomologation {
    id_nomad: string
    msisdn_nomad: string
    url:string
    first_name_nomad: string
    last_name_nomad: string
    statut_dossier_nomad: string
    type_piece_nomad: string
    numero_piece_nomad: string
    nom_agent_nomad: string
    creation_date_nomad: string
    creation_date_idbase: string
    phone_num_idbase: string
    lastname_idbase: string
    firstname_idbase: string
    birthdate_idbase: string
    birthplace_idbase: string
    status_numero_idbase: string
    status_dossier_idbase: string
    numero_piece_idbase: string
    description_idbase: string
    date_etablissement_idbase: string
    lieu_etablissement_idbase: string
    date_expiration_idbase: string
    is_valid: string
    is_checked: boolean
    is_verified: string
    motif_rejet:string
    commentaire_homologation:string 
  }







  export interface RootHomologationDxc {
    current_page: number
    page_size: number
    total_size: number
    perform : number 
    datas: HomologationUserDxc[]
  }
  export interface HomologationUserDxc {    
    res_id?:string,
    piece_url?:string,
    motif_rejet?:string
    msisdn_nomad?:string
    creation_date?: string,
    date?: number,
    identifier?: string,
    type_piece?: string,
    id_serveur_piece?: string,
    repertoire_piece?: string,
    nom_fichier_piece?: string,
    id_serveur_photo?: string,
    repertoire_photo?: string,
    nom_fichier_photo?: string,
    photo_url?:string,
    status_algo?: string,
    status_homologation?: string,
    civility?: string,
    lastname?: string,
    firstname?: string,
    motif?: string,
    birth_date?: string,
    birth_place?: string,
    town?: string,
}
