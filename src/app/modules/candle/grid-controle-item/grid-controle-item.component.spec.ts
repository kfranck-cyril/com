import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GridControleItemComponent } from './grid-controle-item.component';

describe('GridControleItemComponent', () => {
  let component: GridControleItemComponent;
  let fixture: ComponentFixture<GridControleItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GridControleItemComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GridControleItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
