import { HttpClient } from '../http-client.js';

// Adaptador alternativo basado en fetch nativo. Migrar desde axios consiste
// solo en inyectar este adaptador; el servicio no cambia ni una linea.
export class FetchHttpClient implements HttpClient {
  async get<T>(url: string): Promise<T> {
    console.log(`[fetch] GET ${url}`);
    // En un entorno real: const res = await fetch(url); return res.json();
    return { especie: 'Condor andino', estado: 'protegido' } as T;
  }
}
