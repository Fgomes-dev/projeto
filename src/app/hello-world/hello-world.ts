import { Component } from '@angular/core';
import { RouterModule } from "@angular/router";
import { FilhoA } from '../filho-a/filho-a';
import { FilhoB } from '../filho-b/filho-b';

@Component({
  selector: 'app-hello-world',
  imports: [RouterModule, FilhoA, FilhoB],
  templateUrl: './hello-world.html',
  styleUrl: './hello-world.css',
})
export class HelloWorld {

  TextoVaiProFilho: string = '';
  textoVeioDoFilho: string = '';

}
