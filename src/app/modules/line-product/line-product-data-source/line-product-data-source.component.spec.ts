import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LineProductDataSourceComponent } from './line-product-data-source.component';

describe('LineProductDataSourceComponent', () => {
  let component: LineProductDataSourceComponent;
  let fixture: ComponentFixture<LineProductDataSourceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LineProductDataSourceComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LineProductDataSourceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
