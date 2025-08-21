import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TarefasListaComponent } from './paginas/tarefas-lista/tarefas-lista.component';
import { TarefasFormularioComponent } from './paginas/tarefas-formulario/tarefas-formulario.component';

@NgModule({
  declarations: [
    AppComponent,
    TarefasListaComponent,
    TarefasFormularioComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}