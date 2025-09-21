
export interface RootHomologationUser {
    current_page?: string,
    page_size?: string,
    perform?: string,
    total_size?: string,
    datas?: HomologationUser[],
  }

export interface HomologationUser {
    birthdate_idbase?: string,
    creation_date_nomad?: string,
    date_etablissement_idbase?: string,
    date_expiration_idbase?: string,
    first_name_nomad?: string,
    id_nomad?: string,
    is_valid?: false,
    last_name_nomad?: string,
    motif_rejet?:  string,
    msisdn_nomad?: string,
    nom_agent_nomad?: string,
    numero_piece_nomad?: string,
    phone_num_idbase?: string,
    statut_dossier_nomad?: string,
    type_piece_nomad?: string,
    is_checked?: false,
    is_verified?: string
  }