import { TestBed } from '@angular/core/testing';

import { HomologationDetailDxcService } from './homologation-detail-dxc.service';

describe('HomologationDetailDxcService', () => {
  let service: HomologationDetailDxcService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HomologationDetailDxcService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
