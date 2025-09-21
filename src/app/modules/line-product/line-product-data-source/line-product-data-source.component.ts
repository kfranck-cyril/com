import {
  AfterViewInit,
  Component,
  EventEmitter,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { DataSourceResultService } from 'src/app/core/sdk/http/data_source_params.service';
import { LineProductService } from 'src/app/core/sdk/http/line_product.service';
import { LineProductDataSourceService } from 'src/app/core/sdk/http/line_product_data_source.service';
import { UserService } from 'src/app/core/sdk/http/user.service';
import { DataSourceResult } from 'src/app/core/sdk/models/dataSource/data_source_result';
import {

  PrincipalDatasource,
} from 'src/app/core/sdk/models/dataSource/principal_data_source';
import { ProductLineDataSource } from 'src/app/core/sdk/models/dataSource/product_line_data_source';
import { LineProduct } from 'src/app/core/sdk/models/line-product';
import { TableModel } from 'src/app/core/sdk/models/table/table';
import { ToastService } from 'src/app/core/toast/toast.service';

@Component({
  selector: 'app-line-product-data-source',
  templateUrl: './line-product-data-source.component.html',
  styleUrls: ['./line-product-data-source.component.scss'],
})
export class LineProductDataSourceComponent
  implements OnInit, AfterViewInit
{
  error: string;
  principalDataSource: PrincipalDatasource;
  isShowViewSecondaryDataSource: boolean = true;
  isShowViewPrincipalDataSource = false;

  libelleLineProduct: string;
  addFormDatasourceLineproduct: FormGroup;
  lineProduct = new LineProduct();
  addFormSecondaryDatasourceLineproduct: FormGroup;
  tableFieldPrimary: string[] = [];
  dataSourceTable: TableModel[] = [];
  dataSourceResults: DataSourceResult<string>[] = [];
  error_primary_data_source: string;
  error_secondary_data_source: string;
  dataSourceTableSecondary: TableModel[] = [];
  tableFieldSecondary: string[] = [];
  data_colonne: any[] = [];
  filteredColonne: any[];
  loaderPrimaryDataSource: boolean = false;
  loaderSecondaryDataSource: boolean = false;
  @Output() nextCurrentStep = new EventEmitter<number>();

  constructor(
    public userService: UserService ,
    public dataSourceResultService: DataSourceResultService,
    public toastService: ToastService,
    private formBuilder: FormBuilder,
    private lineProductService: LineProductService,
    private lineProductDataSourceService: LineProductDataSourceService
  ) {}

  ngAfterViewInit(): void {

    this.lineProductService.getLineProductObs().subscribe((resp) => {
      this.lineProduct = resp;
      this.libelleLineProduct = resp.product_line_label;
      this.loadLineProductDataSource(this.lineProduct.id);
    });
    
  }

  ngOnInit(): void {
    this.loadDataSourceWithParams();

    this.addFormDatasourceLineproduct = this.formBuilder.group({
      connexion_name: new FormControl('', [Validators.required]),
      source_table: new FormControl('', [Validators.required]),
    });
    this.addFormSecondaryDatasourceLineproduct = this.formBuilder.group({
      connexion_name: new FormControl('', [Validators.required]),
      source_table: new FormControl('', [Validators.required]),
      key_join_secondary: new FormControl('', [Validators.required]),
      key_join_primary: new FormControl('', [Validators.required]),
      selectedColonne: new FormControl('', [Validators.required]),
    });
  }

  loadLineProductDataSource(id) {
    this.lineProductDataSourceService
      .findSecondaryDataSourceByIdLineProduct(id)
      .subscribe((res) => {
        this.principalDataSource = res;
        if (
          this.principalDataSource.id != null ||
          this.principalDataSource.id != undefined
        ) {
          this.isShowViewSecondaryDataSource = false;
          this.isShowViewPrincipalDataSource = true;
          this.loadTableFieldPrimary(res.data_source_id, res.source_table_name);
        }
      });
  }

  onAddDataSourceLineProduct() {
    let dataSourceProductLineList: ProductLineDataSource = {
      product_line: parseInt(this.lineProduct.id),
      data_source: this.addFormDatasourceLineproduct.value.connexion_name,
      source_table_name: this.addFormDatasourceLineproduct.value.source_table,
    };

    this.loaderPrimaryDataSource = true;

    this.lineProductDataSourceService._add(dataSourceProductLineList).subscribe(
      () => {
        this.loaderPrimaryDataSource = false;
        this.addFormDatasourceLineproduct.reset();
        this.loadTableFieldPrimary(
          this.addFormDatasourceLineproduct.value.connexion_name,
          this.addFormDatasourceLineproduct.value.source_table
        );

        this.loadLineProductDataSource(this.lineProduct.id);

        this.toastService.show(`Connexion ajouté avec succes`, {
          classname: 'border border-success fw-bold',
          delay: 1000,
        });
      },
      (error) => {
        this.loaderPrimaryDataSource = false;
        if (error.error && error.error.message) {
          this.error = error.error.message;
        } else {
          this.error =
            "Désolé ! L'opération demandée n'a pas été effectuée correctement, veuillez réessayer plus tard";
        }
      }
    );
  }

  loadTableFieldPrimary(data_source_id, source_table_name) {
    this.dataSourceResultService
      .findColumnsByTableNameAndIdDataSource(data_source_id, source_table_name)
      .subscribe((res) => {
        this.tableFieldPrimary = res;
      });
  }

  onDataSourceSelected() {
    this.loaderPrimaryDataSource = true;
    this.loadTablePrincipal(
      this.addFormDatasourceLineproduct.value.connexion_name
    );
  }
  loadTablePrincipal(idDataSource: string) {
    this.dataSourceResultService.getDatSourceTable(idDataSource).subscribe(
      (res) => {
        this.dataSourceTable = res;
        this.loaderPrimaryDataSource = false;
      },
      (err) => {
        this.loaderPrimaryDataSource = false;
        this.error_primary_data_source =
          "Désolé ! L'opération demandée n'a pas été effectuée correctement, veuillez réessayer plus tard";
      }
    );
  }

  onSubmitSecondaryDatasourceLineProduct() {
    this.loaderSecondaryDataSource = true;
    let colone = '';

    this.addFormSecondaryDatasourceLineproduct.value.selectedColonne.forEach(
      (element) => {
        colone += element.name + ';';
      }
    );

    let secondaryDatasourceLineProduct = {
      product_ligne_data_source: this.principalDataSource.id,
      data_source:
        this.addFormSecondaryDatasourceLineproduct.value.connexion_name,
      source_table_name:
        this.addFormSecondaryDatasourceLineproduct.value.source_table,
      source_key_name:
        this.addFormSecondaryDatasourceLineproduct.value.key_join_secondary,
      principal_source_key_name:
        this.addFormSecondaryDatasourceLineproduct.value.key_join_primary,
      colonnes: colone,
    };

    this.lineProductDataSourceService
      ._addSecondaryDataSource(secondaryDatasourceLineProduct)
      .subscribe(
        () => {
          this.loadLineProductDataSource(this.lineProduct.id);

          this.addFormSecondaryDatasourceLineproduct.reset();
          this.loaderSecondaryDataSource = false;
          this.toastService.show(`Source secondaire ajouté avec succes`, {
            classname: 'border border-success fw-bold',
            delay: 1000,
          });
        },
        (error) => {
          this.loaderSecondaryDataSource = false;
          if (error.error && error.error.message) {
            this.error = error.error.message;
          } else {
            this.error_secondary_data_source =
              "Désolé ! L'opération demandée n'a pas été effectuée correctement, veuillez réessayer plus tard";
          }
        }
      );
  }

  onDataSourceSecondarySelected() {
    console.log("this.addFormSecondaryDatasourceLineproduct.value.connexion_name",this.addFormSecondaryDatasourceLineproduct.value.connexion_name);
    
    this.loadTableSecondary(
      this.addFormSecondaryDatasourceLineproduct.value.connexion_name
    );
  }

  loadTableSecondary(idDataSource: string) {
    this.loaderSecondaryDataSource = true;
    this.dataSourceResultService.getDatSourceTable(idDataSource).subscribe(
      (res) => {
        this.dataSourceTableSecondary = res;
        this.loaderSecondaryDataSource = false;
      },
      (err) => {
        this.error_secondary_data_source =
          "Désolé ! L'opération demandée n'a pas été effectuée correctement, veuillez réessayer plus tard";
      }
    );
  }

  onTableSecondarySelected() {
    this.loadTableFieldSecondary(
      this.addFormSecondaryDatasourceLineproduct.value.source_table
    );
  }

  loadTableFieldSecondary(tableName: string) {
    this.loaderSecondaryDataSource = true;
    this.dataSourceResultService
      .findColumnsByTableNameAndIdDataSource(
        this.addFormSecondaryDatasourceLineproduct.value.connexion_name,
        tableName
      )
      .subscribe(
        (res) => {
          this.tableFieldSecondary = res;
          res.map((el) => {
            this.data_colonne.push({ name: el });
          });
          this.loaderSecondaryDataSource = false;
        },
        (err) => {
          this.error_secondary_data_source =
            "Désolé ! L'opération demandée n'a pas été effectuée correctement, veuillez réessayer plus tard";
        }
      );
  }

  filterColonne(event) {
    let filtered: any[] = [];
    let query = event.query;
    this.data_colonne.forEach((el) => {

      if (el.name.toLowerCase().indexOf(query.toLowerCase()) == 0) {
        filtered.push({name:el.name});
      }
    })

  

    this.filteredColonne = filtered;
  }
  loadDataSourceWithParams() {
    this.dataSourceResultService.get().subscribe((res) => {
      console.log("res===>", res);
      
      this.dataSourceResults = res;
    });
  }

  onRemoveLineProductPrincipalDataSource(id) {
    this.loadTableFieldPrimary(null, null);
    this.lineProductDataSourceService._delete(id).subscribe((res) => {
      this.isShowViewSecondaryDataSource = true;
      this.isShowViewPrincipalDataSource = false;
      this.lineProductDataSourceService
        .findSecondaryDataSourceByIdLineProduct(this.lineProduct.id)
        .subscribe((res) => {
          this.principalDataSource = res;
        });
    });
  }

  

  goToTabConfigurationColumn() {
    this.lineProductService.lineProduct$.next(this.lineProduct);

    this.nextCurrentStep.emit(3);
  }

  onRemoveLineProductSecondaryDataSource(id){

    this.lineProductDataSourceService._deleteSecondaryDataSource(id).subscribe((res) => {
      this.lineProductDataSourceService
        .findSecondaryDataSourceByIdLineProduct(this.lineProduct.id)
        .subscribe((res) => {
          this.principalDataSource = res;
        });
    });


  }
}
