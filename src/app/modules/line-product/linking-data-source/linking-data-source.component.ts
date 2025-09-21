import { Component, OnInit } from '@angular/core';
import { LineProductService } from 'src/app/core/sdk/http/line_product.service';

type HideOrShowView = {
  viewAddLineProduct: boolean;
  viewUpdateLineProduct: boolean;
  viewTableLineProduct: boolean;
};
@Component({
  selector: 'app-linking-data-source',
  templateUrl: './linking-data-source.component.html',
  styleUrls: ['./linking-data-source.component.scss']
})
export class LinkingDataSourceComponent  {

  current = 1;
  isViewTableLineProduct = true;
  isViewAddLineProduct = false;
  isViewUpdateLineProduct = false;

  code_module = "comm"; //page tiitle attribute
  name_module = "Commission"; //page tiitle attribute
  title_page = "Lignes de produits"; //page tiitle attribute


  constructor( public lineProductService: LineProductService,){

  }



  setCurrentStep(step: number) {
    this.current = step;
  }

  updateViewTableOrAddLineProduct(value :HideOrShowView){

    this.isViewTableLineProduct = value.viewTableLineProduct;
    this.isViewAddLineProduct = value.viewAddLineProduct;
    this.isViewUpdateLineProduct = value.viewUpdateLineProduct

  }

 




}
