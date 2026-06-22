// Contrato comun. Cualquier vehiculo de la reserva es sustituible por otro
// (principio de Liskov): todos cumplen recorrer() y se comportan correctamente.

export interface Vehiculo {
  recorrer(): string;
}
