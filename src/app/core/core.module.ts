import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FooterComponent } from './footer/footer.component';
import { HeaderComponent } from './header/header.component';
import { BaseService } from './sdk/http/base.service';
import {RouterModule} from '@angular/router';
import {NgbDropdownModule, NgbPaginationModule} from '@ng-bootstrap/ng-bootstrap';
import { SidebarComponent } from './sidebar/sidebar.component';
import { ErrorPageComponent } from './error-page/error-page.component';
import { BasicLayoutComponent } from './basic-layout/basic-layout.component';

@NgModule({
  declarations: [FooterComponent, HeaderComponent, SidebarComponent, ErrorPageComponent, BasicLayoutComponent],
  imports: [
    CommonModule,
    RouterModule,
    NgbDropdownModule,
    NgbPaginationModule
  ],
  exports: [CommonModule, HeaderComponent, FooterComponent, SidebarComponent],
  providers: [BaseService]
})
export class CoreModule { }
