import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LinkingDataSourceComponent } from './linking-data-source.component';

describe('LinkingDataSourceComponent', () => {
  let component: LinkingDataSourceComponent;
  let fixture: ComponentFixture<LinkingDataSourceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LinkingDataSourceComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LinkingDataSourceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
