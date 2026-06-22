import { Vehiculo } from './vehiculos/vehiculo.js';

// Sin instanceof. Trata a todos los vehiculos a traves del contrato comun,
// asi cualquier subtipo es sustituible sin romper al manager (Liskov).
export class VehicleManager {
  recorrer(vehiculo: Vehiculo): string {
    return vehiculo.recorrer();
  }

  recorrerFlota(vehiculos: Vehiculo[]): string[] {
    return vehiculos.map((v) => v.recorrer());
  }
}
