import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SistematizacionComponent } from './sistematizacion.component';

describe('SistematizacionComponent', () => {
  let component: SistematizacionComponent;
  let fixture: ComponentFixture<SistematizacionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SistematizacionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SistematizacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
