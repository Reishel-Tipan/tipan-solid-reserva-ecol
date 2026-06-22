import { Ave, Nadadora } from './capacidades.js';

// El pinguino come y nada. No implementa Voladora, por lo que ni siquiera
// existe un metodo volar() que pudiera lanzar un error.
export class Pinguino implements Ave, Nadadora {
  comer(): string {
    return 'El pinguino se alimenta.';
  }
  nadar(): string {
    return 'El pinguino nada en el estanque de la reserva.';
  }
}
