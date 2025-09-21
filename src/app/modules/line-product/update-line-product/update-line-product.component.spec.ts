import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateLineProductComponent } from './update-line-product.component';

describe('UpdateLineProductComponent', () => {
  let component: UpdateLineProductComponent;
  let fixture: ComponentFixture<UpdateLineProductComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UpdateLineProductComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateLineProductComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
