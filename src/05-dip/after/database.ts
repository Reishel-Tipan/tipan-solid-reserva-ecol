// Abstraccion de la que dependen tanto el alto nivel (PostService) como
// los detalles (MySQL, Mock). Asi se invierte la dependencia.

export interface Database {
  guardar(tabla: string, dato: unknown): void;
}

export class MySqlDatabase implements Database {
  guardar(tabla: string, dato: unknown): void {
    console.log(`[MySQL] INSERT INTO ${tabla}:`, dato);
  }
}

// Implementacion para pruebas unitarias: se inyecta sin tocar PostService.
export class MockDatabase implements Database {
  public readonly guardados: Array<{ tabla: string; dato: unknown }> = [];

  guardar(tabla: string, dato: unknown): void {
    this.guardados.push({ tabla, dato });
  }
}
