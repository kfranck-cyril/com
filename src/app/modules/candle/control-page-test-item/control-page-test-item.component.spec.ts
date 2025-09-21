import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ControlPageTestItemComponent } from './control-page-test-item.component';

describe('ControlPageTestItemComponent', () => {
  let component: ControlPageTestItemComponent;
  let fixture: ComponentFixture<ControlPageTestItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ControlPageTestItemComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ControlPageTestItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
