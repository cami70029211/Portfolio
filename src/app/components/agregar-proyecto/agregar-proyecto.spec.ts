import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgregarProyecto } from './agregar-proyecto';

describe('AgregarProyecto', () => {
  let component: AgregarProyecto;
  let fixture: ComponentFixture<AgregarProyecto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgregarProyecto],
    }).compileComponents();

    fixture = TestBed.createComponent(AgregarProyecto);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
