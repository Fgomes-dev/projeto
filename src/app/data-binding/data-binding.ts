import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css',
})

export class DataBinding {


  estilizarTitulo =  true;

  //botaoClass = 'botao vermelho';
  //ou
  //botaoClass= ['botao', 'vermelho'];
  //ou
  botaoClass= {botao: true, verde: true, vermelho: false};

  messege = 'meu primeiro dataBinding';

  imagePath = 'assets/acdc.png';

  imageWidth = 300;

  isDisabled = true;

  ariaLabel = 'fechar';

  botaoFechar = `

   boder: 1px solid;
   boder-raius: 45px;
    padding: 5px;
   width: 30 px;
    heigth: 30 px;
    display: flex;
    justify-content: center;
    align-items: center;
    `;  

    nomeCliente = '';

  enablecloseButton() {
    this.isDisabled = !this.isDisabled;
  }

  aplicarEstiloTitulo() {
    this.estilizarTitulo = !this.estilizarTitulo;

    this.botaoClass.verde = !this.botaoClass.verde;
  }

}
