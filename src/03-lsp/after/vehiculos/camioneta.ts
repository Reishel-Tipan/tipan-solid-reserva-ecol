import { Vehiculo } from './vehiculo.js';

export class Camioneta implements Vehiculo {
  recorrer(): string {
    return 'La camioneta recorre los senderos de tierra.';
  }
}
