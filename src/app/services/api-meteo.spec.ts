import { TestBed } from '@angular/core/testing';

import { ApiMeteo } from './api-meteo';

describe('ApiMeteo', () => {
  let service: ApiMeteo;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ApiMeteo);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
