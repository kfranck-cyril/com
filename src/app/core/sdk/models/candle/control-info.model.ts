

export interface RootControlInfo {
    controle_id?: number
    controle_name?: string
    reference: string
    mise_a_jour: string
    number_tests: number
    number_test_failed: number
    number_test_success: number
    frequence: string
    description: string
    resultats_tests: ResultatsTest[]
    statistiques: Test[]
  }
  
  export interface Test {
    test_id:number
    test_name:string
    stats: Stat[]
  }

  export interface Stat{
    VALUES:number
    TITLE:string
    SEMAINE:string
  }

  //page rejeu resultats before launch
  export interface ResultatsTest {
    id: number
    test_output: TestOutput[]
    test_status: string
    test_name:string
    controle: number
  }
  export interface TestOutput {
    label: string
    value: number
  }
  
//page rejeu resultats after launch
  export interface ResultatsRejeuTests {
    label: string
    old_value: number,
    new_value: number
  }
  export interface ResultatsRejeuControle {
    rejeu_id:number,
    controle_id:number,
    controle_name:string,
    controle_date:string,
    resultats_rejeu_tests: ResultatsRejeuTests[],
    accepted:boolean
  }

