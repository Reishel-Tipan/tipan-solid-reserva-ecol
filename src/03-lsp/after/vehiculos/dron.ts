import { Vehiculo } from './vehiculo.js';

// Vehiculo nuevo: el manager lo procesa sin agregar un solo if/else,
// porque solo necesita cumplir el contrato Vehiculo.
export class Dron implements Vehiculo {
  recorrer(): string {
    return 'El dron sobrevuela la reserva para monitorear especies.';
  }
}
