import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Observable } from 'rxjs';
import { LineProductService } from 'src/app/core/sdk/http/line_product.service';
import { LineProductDataSourceService } from 'src/app/core/sdk/http/line_product_data_source.service';
import { UserService } from 'src/app/core/sdk/http/user.service';
import { LineProduct } from 'src/app/core/sdk/models/line-product';
import { ToastService } from 'src/app/core/toast/toast.service';

type HideOrShowView = {
  viewAddLineProduct: boolean;
  viewUpdateLineProduct: boolean;
  viewTableLineProduct: boolean;
};
@Component({
  selector: 'app-table-line-product',
  templateUrl: './table-line-product.component.html',
  styleUrls: ['./table-line-product.component.scss']
})
export class TableLineProductComponent implements OnInit {

  error: string;
  lineProducts: Observable<LineProduct[]>;
  lineProduct = new LineProduct()
  total: Observable<number>;
  isViewTableLineProduct = false;
  isViewAddLineProduct = true;
  isShowAlertErrorViewLineProduct:boolean= false ;
  idLineProduct:any;
  @Output() sendEventValueViewLineProduct = new EventEmitter<HideOrShowView>();
  @Output() nextCurrentStep = new EventEmitter<number>();

  constructor(public userService: UserService ,  public toastService: ToastService ,public lineProductService: LineProductService , public lineProductDataSourceService: LineProductDataSourceService,){

  }

  ngOnInit(): void {
    this.lineProducts = this.lineProductService._lineProducts;
    this.total = this.lineProductService._total;
  }

  redirectToAddLineProduct() {

    this.updateValueViewLineProduct(true,false,false)

  }

  onRadioClick(lineProduct: LineProduct) {
   this.lineProduct = lineProduct
  
  }

  editLineProduct(lineProduct:LineProduct) {
   this.lineProductService.lineProduct$.next(lineProduct)
    this.updateValueViewLineProduct(false,true,false)
    
  }
  removeLineProduct(lineProduct){
    this.lineProductService._delete(lineProduct.id).subscribe(
      () => {
        this.toastService.show(
          `${lineProduct.product_line_label} supprimé avec success`,
          { classname: 'border border-success fw-bold', delay: 1000 }
        );
      },
      (err) => {
        this.error =
        "Désolé ! L'opération demandée n'a pas été effectuée correctement, veuillez réessayer plus tard";
      }
    );

  }

  updateValueViewLineProduct(valueviewAddProduct:boolean , valueviewUpdateProduct:boolean, valueViewTableLineProduct:boolean){

    let hideOrShowView : HideOrShowView = {
      viewAddLineProduct:  valueviewAddProduct,
      viewUpdateLineProduct : valueviewUpdateProduct,
      viewTableLineProduct: valueViewTableLineProduct
    }
    this.sendEventValueViewLineProduct.emit(hideOrShowView)
  }

  goToTabDataSource() {
   if (this.lineProduct.id =="" || this.lineProduct.id ==undefined) {
    this.isShowAlertErrorViewLineProduct=true 
  } else {
    this.isShowAlertErrorViewLineProduct = false ;

    this.lineProductService.lineProduct$.next(this.lineProduct)
  this.nextCurrentStep.emit(2)

  }

  
    }


}
