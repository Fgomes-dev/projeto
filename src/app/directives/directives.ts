import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-directives',
  imports: [CommonModule,FormsModule],
  templateUrl: './directives.html',
  styleUrl: './directives.css',
})
export class Directives {


  classeBotaoVerde = 'botao verde';
  classeBoataoVermelho = 'botao vermelho';
  estiloParagrafo = {'font-size': '14px', 'fonte-style': 'italic'}

  nome = '';

  aplicarEstiloVerde = false;

  composVisiveis = true;

  clientes= [
    {nome: 'Francisco'},
    {nome: 'José'},
    {nome: 'voctoria'},
    {nome: 'marcela'},
  ]


  aplicarEstilos () {

    this.aplicarEstiloVerde = !this.aplicarEstiloVerde

  }

  alterarParaMaiusculo($event: string) {
    this.nome = $event.toUpperCase()
  }

  esconderCampos () {
    this.composVisiveis = !this.composVisiveis;
  }

}
