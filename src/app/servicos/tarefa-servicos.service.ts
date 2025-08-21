import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { TarefaEnvioDTO, TarefaRespostaDTO } from '../modelos/tarefa-dto';
import { StatusTarefa } from '../modelos/status-tarefa.enum';

@Injectable({ providedIn: 'root' })
export class TarefaServicoService {
  private baseUrl = 'http://localhost:8080/api/tarefas';

  constructor(private http: HttpClient) {}

  listar(page = 0, size = 10, sort = 'dataCriacao,desc', q?: string, status?: StatusTarefa) {
  let params = new HttpParams()
    .set('page', String(page))
    .set('size', String(size))
    .set('sort', sort);

  if (q) params = params.set('q', q);
  if (status) params = params.set('status', String(status));

  return this.http.get<any>(this.baseUrl, { params });
}

  obter(id: number) { return this.http.get<TarefaRespostaDTO>(`${this.baseUrl}/${id}`); }
  criar(dto: TarefaEnvioDTO) { return this.http.post<TarefaRespostaDTO>(this.baseUrl, dto); }
  atualizar(id: number, dto: TarefaEnvioDTO) { return this.http.put<TarefaRespostaDTO>(`${this.baseUrl}/${id}`, dto); }
  excluir(id: number) { return this.http.delete<void>(`${this.baseUrl}/${id}`); }
}