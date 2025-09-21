import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddLineProductComponent } from './add-line-product.component';

describe('AddLineProductComponent', () => {
  let component: AddLineProductComponent;
  let fixture: ComponentFixture<AddLineProductComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddLineProductComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddLineProductComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
