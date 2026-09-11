import { TestBed } from '@angular/core/testing';

import { ApiGeo } from './api-geo';

describe('ApiGeo', () => {
  let service: ApiGeo;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ApiGeo);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
