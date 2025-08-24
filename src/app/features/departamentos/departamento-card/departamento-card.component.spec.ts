import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DepartamentoCardComponent } from './departamento-card.component';

describe('DepartamentoCardComponent', () => {
  let component: DepartamentoCardComponent;
  let fixture: ComponentFixture<DepartamentoCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DepartamentoCardComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DepartamentoCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
