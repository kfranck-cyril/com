import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageTestsAddComponent } from './manage-tests-add.component';

describe('ManageTestsAddComponent', () => {
  let component: ManageTestsAddComponent;
  let fixture: ComponentFixture<ManageTestsAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ManageTestsAddComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageTestsAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
