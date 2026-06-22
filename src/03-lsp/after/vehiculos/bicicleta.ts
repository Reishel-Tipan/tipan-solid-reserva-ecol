import { Vehiculo } from './vehiculo.js';

export class Bicicleta implements Vehiculo {
  recorrer(): string {
    return 'La bicicleta avanza por el sendero ecologico.';
  }
}
