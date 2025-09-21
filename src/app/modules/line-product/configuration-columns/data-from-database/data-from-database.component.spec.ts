import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataFromDatabaseComponent } from './data-from-database.component';

describe('DataFromDatabaseComponent', () => {
  let component: DataFromDatabaseComponent;
  let fixture: ComponentFixture<DataFromDatabaseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DataFromDatabaseComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataFromDatabaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
