import { Component } from '@angular/core';

@Component({
  selector: 'app-componente1',
  imports: [],
  templateUrl: './componente1.html',
  styleUrl: './componente1.css'
})
export class Componente1 {
  fecha : Date = new Date();
  diciembre : Date = new Date(2025, 11, 31);

contadorDiciembre(): number {
    const diferencia= this.diciembre.getTime() - this.fecha.getTime();
    const diasDiciembre= Math.ceil(diferencia / (1000 * 60 * 60 * 24));
    return diasDiciembre;
  }

}
