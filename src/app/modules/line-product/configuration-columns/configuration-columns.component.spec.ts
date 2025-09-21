import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfigurationColumnsComponent } from './configuration-columns.component';

describe('ConfigurationColumnsComponent', () => {
  let component: ConfigurationColumnsComponent;
  let fixture: ComponentFixture<ConfigurationColumnsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConfigurationColumnsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConfigurationColumnsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
