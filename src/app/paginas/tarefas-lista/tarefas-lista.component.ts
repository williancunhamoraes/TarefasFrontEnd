import { Component, OnInit } from '@angular/core';
import { TarefaServicoService } from '../../servicos/tarefa-servicos.service';
import { StatusTarefa } from '../../modelos/status-tarefa.enum';
import { TarefaRespostaDTO } from '../../modelos/tarefa-dto';

@Component({
  selector: 'app-tarefas-lista',
  templateUrl: './tarefas-lista.component.html',
  styleUrls: ['./tarefas-lista.component.css']
})
export class TarefasListaComponent implements OnInit {
  itens: TarefaRespostaDTO[] = [];
  total=0; pagina=0; tamanho=10; ordenacao='dataCriacao,desc';
  q=''; status?: StatusTarefa;
  StatusTarefa = StatusTarefa;

  constructor(private api: TarefaServicoService) {}

  ngOnInit(): void { this.carregar(); }

  carregar(){
    this.api.listar(this.pagina, this.tamanho, this.ordenacao, this.q, this.status)
      .subscribe(p => { this.itens = p.content; this.total = p.totalElements; });
  }

  trocarOrdenacao(campo: string){
    const [c, dir] = this.ordenacao.split(',');
    const novaDir = (c===campo && dir==='asc') ? 'desc':'asc';
    this.ordenacao = `${campo},${novaDir}`; this.carregar();
  }

  excluir(id: number){
    if(confirm('Excluir tarefa?')){
      this.api.excluir(id).subscribe(()=> this.carregar());
    }
  }
}