import { TestBed } from '@angular/core/testing';

import { Condomino } from './condomino';

describe('Condomino', () => {
  let service: Condomino;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Condomino);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
