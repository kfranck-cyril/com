import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RandomTitlePageComponent } from './random-title-page.component';

describe('RandomTitlePageComponent', () => {
  let component: RandomTitlePageComponent;
  let fixture: ComponentFixture<RandomTitlePageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RandomTitlePageComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RandomTitlePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
