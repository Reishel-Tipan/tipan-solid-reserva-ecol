// PROBLEMA (antes): la interfaz Bird obliga a TODAS las aves a volar y nadar.
// Un Pinguino no vuela, asi que su metodo volar() debe lanzar un error:
// la interfaz es "gorda" y fuerza implementaciones invalidas.

export interface Bird {
  comer(): string;
  volar(): string;
  nadar(): string;
}

export class Aguila implements Bird {
  comer(): string {
    return 'El aguila se alimenta.';
  }
  volar(): string {
    return 'El aguila vuela sobre la reserva.';
  }
  nadar(): string {
    // El aguila no nada: metodo forzado por la interfaz.
    throw new Error('El aguila no nada');
  }
}

export class Pinguino implements Bird {
  comer(): string {
    return 'El pinguino se alimenta.';
  }
  volar(): string {
    // El pinguino no vuela: la interfaz lo obliga a implementar esto mal.
    throw new Error('El pinguino no vuela');
  }
  nadar(): string {
    return 'El pinguino nada en el estanque de la reserva.';
  }
}
