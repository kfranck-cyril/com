export class Controles{
    controle_id:number;
    controle_name:string;
    reference:string;
    mise_a_jour:string;
    number_tests:number;
    number_test_failed:number;
    number_test_success:number;
    frequence:string; 
    description:string;
}

export class Control{
    controle_name:string;
    reference:string;
    frequence:string; 
    description:string;
}

export class Test{
    id:number;
    test_name:string;
    test_index_name:string;
    controle:number;
    description:string;
}

export class test{
    test_name:string;
    controle:number;
    description:string;
}