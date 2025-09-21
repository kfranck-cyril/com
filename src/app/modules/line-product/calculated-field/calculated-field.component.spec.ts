import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalculatedFieldComponent } from './calculated-field.component';

describe('CalculatedFieldComponent', () => {
  let component: CalculatedFieldComponent;
  let fixture: ComponentFixture<CalculatedFieldComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CalculatedFieldComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CalculatedFieldComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
