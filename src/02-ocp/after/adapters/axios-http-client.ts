import { HttpClient } from '../http-client.js';

// Simulacion de la libreria externa "axios".
const axios = {
  async get(url: string): Promise<{ data: unknown }> {
    console.log(`[axios] GET ${url}`);
    return { data: { especie: 'Condor andino', estado: 'protegido' } };
  },
};

// Adaptador que envuelve axios detras del contrato HttpClient.
export class AxiosHttpClient implements HttpClient {
  async get<T>(url: string): Promise<T> {
    const respuesta = await axios.get(url);
    return respuesta.data as T;
  }
}
