import {Component, EventEmitter, Input, Output} from '@angular/core';
import {Router} from "@angular/router";
import {UserAuthentication} from "../sdk/models/user-authentication";
import { UserService } from '../sdk/http/user.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent  {
  apiUrl = environment.logoutUrl;
  public active = false;
  currentUser: UserAuthentication;
  authorizedPages: any;
  @Input() isOpen: boolean;
  @Output() toggleHeaderMenu = new EventEmitter();
  constructor(public userService: UserService,
              public router: Router) {
    

  }


  logout() {
    this.toggleHeaderMenu.emit(false);
    const url =this.apiUrl+"/"
  this.userService.logout(url);
  
  }


  menuToggled() {
    this.isOpen = true;
    this.toggleHeaderMenu.emit(this.isOpen);
  }
}
