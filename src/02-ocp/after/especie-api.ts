import { HttpClient } from './http-client.js';

// El servicio depende del contrato HttpClient (abstraccion), no de axios.
// Cambiar de axios a fetch = inyectar otro adaptador, sin tocar esta clase.
export class EspecieApi {
  constructor(private readonly http: HttpClient) {}

  async obtenerEspecie(id: string): Promise<unknown> {
    return this.http.get(`https://api.vidanatural.org/especies/${id}`);
  }
}
