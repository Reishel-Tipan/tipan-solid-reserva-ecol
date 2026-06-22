// PROBLEMA (antes): VehicleManager usa instanceof para decidir como recorrer
// la reserva. Cada vehiculo nuevo (Dron, Lancha...) obliga a agregar otro if/else.

export class Camioneta {
  conducir(): string {
    return 'La camioneta recorre los senderos de tierra.';
  }
}

export class Bicicleta {
  pedalear(): string {
    return 'La bicicleta avanza por el sendero ecologico.';
  }
}

type Vehiculo = Camioneta | Bicicleta;

export class VehicleManager {
  recorrer(vehiculo: Vehiculo): string {
    // Cadena de instanceof: fragil y cerrada a la extension.
    if (vehiculo instanceof Camioneta) {
      return vehiculo.conducir();
    } else if (vehiculo instanceof Bicicleta) {
      return vehiculo.pedalear();
    }
    throw new Error('Vehiculo no soportado');
  }
}
