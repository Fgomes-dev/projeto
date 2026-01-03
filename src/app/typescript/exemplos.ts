import { helloWorld } from "./hello";
import { randomNumbers,pi, phi, returnPI } from "./math";

function calcularArea() {
    const obj = {with: 15, height: 30}

    const area = obj.with * obj.height;

    return area
}

function usuario() {
    const usuario = {
        nome:"Francisco",
        idade:26
    }
}

function calculo() {
    return Math.random() < 5;
}

function valicacao () {
    const valor= Math.random() < 0.5? 'a' : 'b';

    if (valor === 'a') {
        //condição a
    }
    else if(valor === 'b') {
        //condição b
    }
}

function exibirMensagem(pessoa: string, data:string): string {

    console.log(`Olá ${pessoa}, hoje é ${data}`);

    return 'test';
}

exibirMensagem('Francisco', '15/12/2025');

let mensagem: string = 'Apredizagem em Typescript';

let mensagem2: string = 'O segredo é nunca desistir';

let number1: number = 3.3;

let nunber2: number = 5.7

function olaDev(mensagem: string): string {

    return `Olá Dev ${mensagem}`;
}

function exibirCoordenadas(pt: {x: number, y:number}): string {

    return `${pt.x} ${pt.y}`;
}
exibirCoordenadas({x:10, y:20});

function exibirNome(obj: {nome:string, sobrenome:string}): string {

    let mensagem = '';

    if (obj.sobrenome === undefined) {
        mensagem = `Seu nome é ${obj.nome}`;
    }
    else {

        mensagem = `Seu nome é ${obj.nome} e seu sobre nome é ${obj.sobrenome}`;
    }

    return mensagem;
}

exibirNome({nome: 'Francisco', sobrenome: 'Gomes'});


function exibirIds(id: number | string) {
    
    let mensagem ='';

    if(typeof id=== 'number') {
        mensagem = `Seu id númerico é ` + id.toString();
    }
    else  {
        mensagem = id.toUpperCase();
    }

    return mensagem;
}

exibirIds(3);

exibirIds('345');

interface Ponto {
    x: number;
    y: number
}

function imprimirPonto(p: Ponto) {

    return `Seu ponto é ${p.x} ${p.y}`;
}
imprimirPonto({x: 8, y: 9});

function imprimirTexto(texto: string, alinhamento: 'left'| 'right' | 'center') {

}

imprimirTexto('meu texto', 'left');

var teste = null;

console.log(teste);

var teste2;

console.log(teste2);

function fazerAlgo(lista: Array<string>) {

}

fazerAlgo(new Array('Olá', 'Dev'));

//Vamos trabalhar com classes

//classes
class Point {
    x: number = 0;
    y: number = 0;
}

let p = new Point();
p.x = 4;
p.y = 7;

console.log(`${p.x} ${p.y}`);

//construtor
class BoasVindas {
    mensagem: string;

    constructor() {
        this.mensagem = 'Bem-vindo Dev!';
    }
}

let m = new BoasVindas();

console.log(m.mensagem)

//Readonly

class Saudacoes {
    readonly mensagem: string;

    constructor() {
        this.mensagem = 'Seja muito bem-vindo Dev!'
    }

    dizerOla() {
        console.log(this.mensagem)
    }
}

//Getters e Setters
let s = new Saudacoes();

class C {
    _length = 0;

    get length(): number {

        if (this.length > 0)
            return 100;
        else 
            return this._length;      
    }

    set length(value: number ) {

        if (value > 10)
            this._length = value;
    }
}
//Extends

class Animal {
    public andar(): void {
        console.log('animal andando...');
    }
}

class Cachorro extends Animal {
    public latir(): void  {
        console.log('Au au');

        this.andar
    }
}

let viraLata = new Cachorro();

//export e import
helloWorld();

//exportar várias coisas
let r = new randomNumbers();

console.log(pi)



