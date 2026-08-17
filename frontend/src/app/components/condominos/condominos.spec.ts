import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Condominos } from './condominos';

describe('Condominos', () => {
  let component: Condominos;
  let fixture: ComponentFixture<Condominos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Condominos],
    }).compileComponents();

    fixture = TestBed.createComponent(Condominos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
