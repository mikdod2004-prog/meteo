import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MeteoApp } from './meteo-app';

describe('MeteoApp', () => {
  let component: MeteoApp;
  let fixture: ComponentFixture<MeteoApp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MeteoApp],
    }).compileComponents();

    fixture = TestBed.createComponent(MeteoApp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
