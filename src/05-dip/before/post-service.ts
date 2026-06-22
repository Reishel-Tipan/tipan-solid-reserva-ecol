// PROBLEMA (antes): PostService instancia una dependencia concreta (MySqlDatabase)
// dentro de si mismo. No se puede sustituir por un mock en pruebas sin tocar
// el codigo: el modulo de alto nivel depende de un detalle de bajo nivel.

class MySqlDatabase {
  guardar(tabla: string, dato: unknown): void {
    console.log(`[MySQL] INSERT INTO ${tabla}:`, dato);
  }
}

export class PostService {
  private readonly db = new MySqlDatabase(); // acoplamiento concreto

  publicar(titulo: string): void {
    this.db.guardar('publicaciones', { titulo });
  }
}
