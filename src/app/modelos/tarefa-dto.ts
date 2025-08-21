import { StatusTarefa } from './status-tarefa.enum';

export interface TarefaEnvioDTO {
  titulo: string;
  descricao: string;
  status: StatusTarefa;
  usuarioAtualizacao: string;
}

export interface TarefaRespostaDTO {
  id: number;
  titulo: string;
  descricao: string;
  status: StatusTarefa;
  dataCriacao: string;
  dataAtualizacao: string;
  usuarioAtualizacao: string;
}