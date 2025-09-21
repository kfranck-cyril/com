import {Component, OnInit, Output, EventEmitter, Input} from '@angular/core';
import {UserAuthentication} from "../sdk/models/user-authentication";
import { UserService } from '../sdk/http/user.service';
@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent  {
  currentUser: UserAuthentication;
  authorizedPages: any;
  status: boolean;
  isCollapsed = false;
  isCollapsed2 = false;

  @Input() isOpen: boolean;
  @Output() toggleHeaderMenu = new EventEmitter();

  constructor(public userService: UserService) {



  }


 
  menuToggled() {
    this.isOpen = false;
    this.toggleHeaderMenu.emit(this.isOpen);
  }
}
