import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TarefasListaComponent } from './paginas/tarefas-lista/tarefas-lista.component';
import { TarefasFormularioComponent } from './paginas/tarefas-formulario/tarefas-formulario.component';

const routes: Routes = [
  { path: 'tarefas', component: TarefasListaComponent },
  { path: 'tarefas/novo', component: TarefasFormularioComponent },
  { path: 'tarefas/editar/:id', component: TarefasFormularioComponent },
  { path: '', pathMatch: 'full', redirectTo: 'tarefas' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
