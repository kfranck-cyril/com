import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateRulesComponent } from './update-rules.component';

describe('UpdateRulesComponent', () => {
  let component: UpdateRulesComponent;
  let fixture: ComponentFixture<UpdateRulesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UpdateRulesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateRulesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
