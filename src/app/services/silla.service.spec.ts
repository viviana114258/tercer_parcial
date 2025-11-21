import { TestBed } from '@angular/core/testing';

import { SillaService } from './silla.service';

describe('SillaService', () => {
  let service: SillaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SillaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
