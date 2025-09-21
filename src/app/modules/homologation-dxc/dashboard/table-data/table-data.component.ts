import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Observable } from 'rxjs';
import { HomologationUserDxc } from 'src/app/core/sdk/models/homologation/homogation_result.model';
type ActionUser = {
  res_id:string ,
  is_verified : string 
}
@Component({
  selector: 'app-table-data',
  templateUrl: './table-data.component.html',
  styleUrls: ['./table-data.component.scss']
})
export class TableDataComponent implements OnInit{

  ngOnInit(): void {
    // 
  }

  @Input() itemHomologationUsers$ :Observable<HomologationUserDxc[]>
  @Input() itemLoaderHomologationUser$ :Observable<boolean>
  @Input() itemTotalHomologationUsers$ :Observable<number>
  
  @Output() detailUser = new EventEmitter<string>();
  @Output() load = new EventEmitter<string>();
  @Output() actionUser = new EventEmitter<ActionUser>();

  @Input() itemSelectedDataHomologation


  itemLoadHomologationUser($event){
    this.load.emit($event)
  }

  itemSelectUser(value: string) {
    this.detailUser.emit(value);
  }

  itemUpdateData(is_verified ,res_id){
    this.actionUser.emit({res_id, is_verified})
  }

  //  || (status_maintley === 'VALIDE' && status_homologation === 'VALIDE')

  changeStatut(status_algo, status_maintley, status_homologation){
    console.log("status_algo", status_algo);
    console.log("status_maintley", status_maintley);
    console.log("status_homologation", status_homologation);
    
    let isDesable = false
    
    if (status_homologation !== null) {
      
      isDesable = true

    }else{
        
      if ((status_algo === 'VALIDE' && status_maintley === 'VALIDE')  || (status_algo === 'INVALIDE' && status_maintley === 'A SUSPENDRE')) {
        isDesable = true

      }
      
    }
    
    return isDesable
  }

}
