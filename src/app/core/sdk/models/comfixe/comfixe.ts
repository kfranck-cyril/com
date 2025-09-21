
export interface RootComFixe {
  id: number
  label: string
  rule_json: RuleJson
}

export interface RuleJson {
    grille: Grille[];
    grossiste: Grossiste;
    agent: Grossiste;
  }

  export interface Grille {
    inf: number
    sup: number
    commission: number
  }
  
  export interface Grossiste {
    grade_commission: GradeCommissionGrossiste[]
    grade_RIPSI: string[]
    taux_RIPSI: number
    default_sharing: number
  }
  
  export interface GradeCommissionAgent {
    grade: string
    sharing: number
  }
  
  export interface Agent {
    grade_commission: GradeCommissionAgent[]
    grade_RIPSI: string[]
    taux_RIPSI: number
    default_sharing: number
  }
  
  export interface GradeCommissionGrossiste {
    grade: string
    sharing: number
  }
  

  export interface AddGrilleRow{
    
      module_name: string 
      inf: number,
      sup: number,
      commission: number
    
  }


  export interface AddGradeCommission{
    
      module_name: string,
      type: string,
      grade:string,
      sharing: number
    
  }


  export interface AddGradeRipsi{
    
      module_name: string,
      type: string,
      grade: string
    
  }

  export interface AddDefaultValue {
    
      module_name: string,
      type: string,
      value_name:string,
      value: number
    
  }