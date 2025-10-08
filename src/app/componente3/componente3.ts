import { Component } from '@angular/core';

@Component({
  selector: 'app-componente3',
  imports: [],
  templateUrl: './componente3.html',
  styleUrl: './componente3.css'
})

export class Componente3 {
  a:number=7689;
  b:number=3;

  factura(){
    return "El importe total es: " + this.a*this.b;
  }
}
