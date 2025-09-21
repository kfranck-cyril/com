import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableLineProductComponent } from './table-line-product.component';

describe('TableLineProductComponent', () => {
  let component: TableLineProductComponent;
  let fixture: ComponentFixture<TableLineProductComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TableLineProductComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableLineProductComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
