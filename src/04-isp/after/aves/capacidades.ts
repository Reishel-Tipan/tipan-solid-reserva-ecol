// Interfaces segregadas por capacidad. Cada ave implementa SOLO lo que sabe hacer.
// Asi un Pinguino nunca tendra un metodo volar() que lance errores.

export interface Ave {
  comer(): string;
}

export interface Voladora {
  volar(): string;
}

export interface Nadadora {
  nadar(): string;
}
