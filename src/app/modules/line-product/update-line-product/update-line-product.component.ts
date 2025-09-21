import { AfterViewInit, Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { LineProductService } from 'src/app/core/sdk/http/line_product.service';
import { PerimeterService } from 'src/app/core/sdk/http/perimeter.service';
import { LineProduct } from 'src/app/core/sdk/models/line-product';
import { ToastService } from 'src/app/core/toast/toast.service';

type HideOrShowView = {
  viewAddLineProduct: boolean;
  viewUpdateLineProduct: boolean;
  viewTableLineProduct: boolean;
};
@Component({
  selector: 'app-update-line-product',
  templateUrl: './update-line-product.component.html',
  styleUrls: ['./update-line-product.component.scss']
})
export class UpdateLineProductComponent implements OnInit{


  error: string;
  updateFormLineProduct: FormGroup;
  perimetersLabels = [];
  idLineProduct:number;
  isViewTableAddProduct:boolean;
  isViewTableLIneProduct:boolean;
  showButtonSubmit:boolean= true 
  showButtonLoading:boolean= false 
  lineProduct = new LineProduct()
  @Output() sendEventValueViewLineProduct = new EventEmitter<HideOrShowView>();
  
  constructor(public perimeterService: PerimeterService, private formBuilder: FormBuilder, 
    private lineProductService: LineProductService  , public toastService: ToastService ){

    

  }


  ngOnInit(): void {
   this.updateFormLineProduct = this.formBuilder.group({
      lineProduct: new FormControl('', [Validators.required]),
      perimeterLabel: new FormControl('', [Validators.required]),
      isActive: new FormControl('', [Validators.required]),
    });

    this.loadProduct()

    this.lineProductService.getLineProductObs().subscribe((lineProduct)=>{
      this.idLineProduct = parseInt(lineProduct.id)
       this.lineProduct = lineProduct ;  

      this.findLineProductById(lineProduct.id)
                   
    }) 
   
  }

  loadProduct() {
    this.perimeterService.getProduct().subscribe((res) => {
      this.perimetersLabels = res;
    });
  }

  findLineProductById(idLineProduct){

    this.lineProductService._getLineProductById(idLineProduct).subscribe((res)=>{
     
      this.updateFormLineProduct.patchValue({
        lineProduct: res.product_line_label,
        perimeterLabel :res.perimeter,
        isActive: res.active,
      });
    })

  }

  get f() {
    return this.updateFormLineProduct.controls;
  }

  onSubmitLineProduct() {
    let lineProduct = {
      id: this.idLineProduct,
      product_line_label: this.updateFormLineProduct.value.lineProduct,
      perimeter: this.updateFormLineProduct.value.perimeterLabel,
      active: this.updateFormLineProduct.value.isActive,
    };
    this.showButtonSubmit= false 
    this.showButtonLoading= true 
    this.lineProductService._update(lineProduct).subscribe(
      () => {

        this.toastService.show(
          `${this.updateFormLineProduct.value.lineProduct} modifieé avec succes`,
          { classname: 'border border-success fw-bold', delay: 1000 }
        );
        this.showButtonSubmit= true 
        this.showButtonLoading= false 
        this.updateValueViewLineProduct(false,false,true)
      },
      (error) => {
        this.showButtonSubmit= true 
        this.showButtonLoading= false 
        if (error.error && error.error.message) {
          this.error = error.error.message;
        } else {
          this.error =
            "Désolé ! L'opération demandée n'a pas été effectuée correctement, veuillez réessayer plus tard";
        }
      }
    );
  }

  goToViewListLineProduct($event: any) {
    this.updateValueViewLineProduct(false,false,true)
   
  }

  updateValueViewLineProduct(valueviewAddProduct:boolean ,valueviewUpdateProduct:boolean, valueViewTableLineProduct:boolean){

    this.isViewTableAddProduct = valueviewAddProduct;
    this.isViewTableLIneProduct = valueViewTableLineProduct;

    let hideOrShowView : HideOrShowView = {
      viewAddLineProduct:  this.isViewTableAddProduct,
      viewUpdateLineProduct: valueviewUpdateProduct,
      viewTableLineProduct: this.isViewTableLIneProduct
    }
    this.sendEventValueViewLineProduct.emit(hideOrShowView)
  }
    
}
