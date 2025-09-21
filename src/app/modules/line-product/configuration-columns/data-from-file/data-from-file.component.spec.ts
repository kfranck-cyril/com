import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataFromFileComponent } from './data-from-file.component';

describe('DataFromFileComponent', () => {
  let component: DataFromFileComponent;
  let fixture: ComponentFixture<DataFromFileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DataFromFileComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataFromFileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
