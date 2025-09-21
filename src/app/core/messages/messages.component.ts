import { Component } from '@angular/core';
import {Observable, tap} from 'rxjs';
import { MessagesService } from './messages.service';

@Component({
  selector: 'app-messages',
  templateUrl: './messages.component.html',
  styleUrls: ['./messages.component.scss']
})
export class MessagesComponent {


  showMessages = false ;

  errors$:Observable<string[]>

  constructor(public messagesServices : MessagesService) {

    
    
  }

  ngOnInit() {


    this.errors$ = this.messagesServices.errors$.pipe(tap(()=>this.showMessages= true));
  }


  onClose() {
;
    this.showMessages = false 

  }

}
