import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddNewHierarchieComponent } from './add-new-hierarchie.component';

describe('AddNewHierarchieComponent', () => {
  let component: AddNewHierarchieComponent;
  let fixture: ComponentFixture<AddNewHierarchieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddNewHierarchieComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddNewHierarchieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
