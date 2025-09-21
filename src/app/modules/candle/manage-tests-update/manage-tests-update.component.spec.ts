import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageTestsUpdateComponent } from './manage-tests-update.component';

describe('ManageTestsUpdateComponent', () => {
  let component: ManageTestsUpdateComponent;
  let fixture: ComponentFixture<ManageTestsUpdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ManageTestsUpdateComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageTestsUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
