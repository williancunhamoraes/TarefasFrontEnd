import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TarefasFormularioComponent } from './tarefas-formulario.component';

describe('TarefasFormularioComponent', () => {
  let component: TarefasFormularioComponent;
  let fixture: ComponentFixture<TarefasFormularioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TarefasFormularioComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TarefasFormularioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
