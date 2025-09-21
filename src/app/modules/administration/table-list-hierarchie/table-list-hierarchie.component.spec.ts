import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableListHierarchieComponent } from './table-list-hierarchie.component';

describe('TableListHierarchieComponent', () => {
  let component: TableListHierarchieComponent;
  let fixture: ComponentFixture<TableListHierarchieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TableListHierarchieComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableListHierarchieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
