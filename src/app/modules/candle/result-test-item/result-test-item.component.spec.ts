import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResultTestItemComponent } from './result-test-item.component';

describe('ResultTestItemComponent', () => {
  let component: ResultTestItemComponent;
  let fixture: ComponentFixture<ResultTestItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ResultTestItemComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResultTestItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
