import { TestBed } from '@angular/core/testing';

import { HomologationDashboardDxcService } from './homologation-dashboard-dxc.service';

describe('HomologationDashboardDxcService', () => {
  let service: HomologationDashboardDxcService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HomologationDashboardDxcService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
