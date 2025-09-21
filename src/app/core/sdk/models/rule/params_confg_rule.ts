import { ParamCalculateField } from "../calculate-field/calculate_field"

export interface ConfigRule {
    rule_id: number
    condition_id: number
    product_line: number
    rule_name: string
    active_rule: boolean
    params: Params
    rule_json: RuleJson
    rule_json_calculer: RuleJson

  }
  
  export interface Params {
    select: Select[]
    mode_frequence ? : string 
    select_calculer: ParamCalculateField[]
    filter: Filter 
    frequence: Frequence[]
    group_by: GroupBy[]
    formule: Formule
  }
  
  export interface Select {
    function: string
    field: string
    alias: string
  }
  
  export interface Filter {
    sql: string
  }
  
  export interface Frequence {
    colonne: string
    periodicite: string
  }
  
  export interface GroupBy {
    id: string
    label: string
    type: string
  }
  
  export interface Formule {
    initial_field:string;
    field: string
    operateur: string
    value: number
  }
  
  export interface RuleJson {
    condition: string
    rules: Rule[]
    valid: boolean
  }
  
  export interface Rule {
    id: string
    field: string
    type: string
    input: string
    operator: string
    value: string
  }
  