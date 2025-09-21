import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageTestsListComponent } from './manage-tests-list.component';

describe('ManageTestsListComponent', () => {
  let component: ManageTestsListComponent;
  let fixture: ComponentFixture<ManageTestsListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ManageTestsListComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageTestsListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
