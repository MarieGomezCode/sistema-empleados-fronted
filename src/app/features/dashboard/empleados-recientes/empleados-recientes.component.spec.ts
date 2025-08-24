import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmpleadosRecientesComponent } from './empleados-recientes.component';

describe('EmpleadosRecientesComponent', () => {
  let component: EmpleadosRecientesComponent;
  let fixture: ComponentFixture<EmpleadosRecientesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmpleadosRecientesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EmpleadosRecientesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
