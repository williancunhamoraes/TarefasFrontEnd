import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TarefaServicoService } from '../../servicos/tarefa-servicos.service';
import { StatusTarefa } from '../../modelos/status-tarefa.enum';
import { TarefaEnvioDTO, TarefaRespostaDTO } from '../../modelos/tarefa-dto';

@Component({
  selector: 'app-tarefas-formulario',
  templateUrl: './tarefas-formulario.component.html'
})

export class TarefasFormularioComponent implements OnInit {

  dataAtualizacao?: string;

  form = this.fb.group({
    id: [],
    titulo: ['', [Validators.required, Validators.maxLength(120)]],
    descricao: ['', [Validators.required, Validators.maxLength(2000)]],
    status: [StatusTarefa.PENDENTE, Validators.required],
    usuarioAtualizacao: ['usuario.demo', [Validators.required, Validators.maxLength(120)]]
  });
  StatusTarefa = StatusTarefa;

  constructor(private fb: FormBuilder, private api: TarefaServicoService, private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.api.obter(+id).subscribe((t: TarefaRespostaDTO) => {
        this.form.patchValue(t);
        this.dataAtualizacao = t.dataAtualizacao;
      });
    }
        
    if (id) this.api.obter(+id).subscribe((t: TarefaRespostaDTO) => this.form.patchValue(t));
  }

  salvar(){
    const v = this.form.value as TarefaEnvioDTO;
    const id = this.form.value.id as number | null;
    const req = id ? this.api.atualizar(id, v) : this.api.criar(v);
    req.subscribe(()=> this.router.navigate(['/tarefas']));
  }
}