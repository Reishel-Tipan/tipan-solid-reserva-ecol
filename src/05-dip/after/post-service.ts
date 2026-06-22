import { Database } from './database.js';

// PostService depende de la abstraccion Database, inyectada por constructor.
// Inyectar un MockDatabase para pruebas es inmediato y no modifica esta clase.
export class PostService {
  constructor(private readonly db: Database) {}

  publicar(titulo: string): void {
    this.db.guardar('publicaciones', { titulo });
  }
}
