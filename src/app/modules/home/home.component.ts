import { Component, OnInit } from '@angular/core';
import { UserService } from 'src/app/core/sdk/http/user.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  canvas:any; ctx:any; canvas2:any; ctx2:any; canvas3:any; ctx3:any;
  modules : [
    {'module_name':'Commission','module_code':'comm','module_description':'', 'module_link':'/data-source/list'},
    {'module_name':'Homologation','module_code':'hmlg','module_description':'', 'module_link':'/homologation/dashboard'},
    {'module_name':'Candle','module_code':'candle','module_description':'', 'module_link':'/candle/dashboard'},
  ];
  constructor(public userService: UserService) { }

  ngOnInit(): void {
  
  }

  
  
}
