import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { LineProductService } from 'src/app/core/sdk/http/line_product.service';
import { PerimeterService } from 'src/app/core/sdk/http/perimeter.service';
import { ToastService } from 'src/app/core/toast/toast.service';

type HideOrShowView = {
  viewAddLineProduct: boolean;
  viewTableLineProduct: boolean;
};
@Component({
  selector: 'app-add-line-product',
  templateUrl: './add-line-product.component.html',
  styleUrls: ['./add-line-product.component.scss']
})
export class AddLineProductComponent implements OnInit {


  error: string;
  idLineProduct:any ;
  isViewTableAddProduct:boolean;
  isViewTableLIneProduct:boolean;
  showButtonSubmit:boolean= true 
  showButtonLoading:boolean= false 
  @Output() sendEventValueViewLineProduct = new EventEmitter<HideOrShowView>();

  perimetersLabels = [];

  addFormLineProduct: FormGroup;


  constructor( private formBuilder: FormBuilder, public perimeterService: PerimeterService,   public toastService: ToastService,public lineProductService: LineProductService){

  }

  ngOnInit(): void {
    this.addFormLineProduct = this.formBuilder.group({
      lineProduct: new FormControl('', [Validators.required]),
      perimeterLabel: new FormControl('', [Validators.required]),
      isActive: new FormControl('', [Validators.required]),
    });

    this.loadProduct()
  }

  onSubmitLineProduct() {
  
    let lineProduct = {
      product_line_label: this.addFormLineProduct.value.lineProduct,
      perimeter: this.addFormLineProduct.value.perimeterLabel,
      active: this.addFormLineProduct.value.isActive,
    };

    this.lineProductService._add(lineProduct).subscribe(
      () => {
        this.showButtonLoading = true ;
        this.showButtonSubmit =false ;
        this.toastService.show(
          `${this.addFormLineProduct.value.lineProduct} ajouté avec succes`,
          { classname: 'border border-success fw-bold', delay: 1000 }
        );
        this.showButtonLoading = false ;
        this.showButtonSubmit =true ;
        this.updateValueViewLineProduct(false,true)
      },
      (error) => {
        this.showButtonLoading = false ;
        this.showButtonSubmit =true ;
        if (error.error && error.error.message) {
          this.error = error.error.message;
        } else {
          this.error =
            "Désolé ! L'opération demandée n'a pas été effectuée correctement, veuillez réessayer plus tard";
        }
      }
    );
  }

 

  loadProduct() {
    this.perimeterService.getProduct().subscribe((res) => {
      this.perimetersLabels = res;
    });
  }

  goToViewListLineProduct(event: Event){
   
    event.preventDefault()
    
    this.updateValueViewLineProduct(false,true)

  }

  get f() {
    return this.addFormLineProduct.controls;
  }

  updateValueViewLineProduct(valueviewAddProduct:boolean , valueViewTableLineProduct){

    this.isViewTableAddProduct = valueviewAddProduct;
    this.isViewTableLIneProduct = valueViewTableLineProduct;

    let hideOrShowView : HideOrShowView = {
      viewAddLineProduct:  this.isViewTableAddProduct,
      viewTableLineProduct: this.isViewTableLIneProduct
    }
    this.sendEventValueViewLineProduct.emit(hideOrShowView)
  }
}
