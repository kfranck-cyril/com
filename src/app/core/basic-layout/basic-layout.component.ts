import { Component } from '@angular/core';

@Component({
  selector: 'app-basic-layout',
  templateUrl: './basic-layout.component.html',
  styleUrls: ['./basic-layout.component.scss']
})
export class BasicLayoutComponent  {

  title = 'backoffice';
  menuOpen: boolean;


  
  toggleMenuHandler(event) {
    this.menuOpen = event;
  }
  closeSidbar(){

    this.menuOpen = false ;
  }

}
