import { TestBed } from '@angular/core/testing';

import { Bloque } from './bloque';

describe('Bloque', () => {
  let service: Bloque;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Bloque);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
