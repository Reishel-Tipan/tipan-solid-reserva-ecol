// PROBLEMA (antes): el servicio depende rigidamente de axios.
// Si axios tiene una vulnerabilidad y hay que migrar a fetch, se debe
// reescribir esta clase. No esta cerrada a modificacion.

// Simulacion de la libreria externa "axios".
const axios = {
  async get(url: string): Promise<{ data: unknown }> {
    console.log(`[axios] GET ${url}`);
    return { data: { especie: 'Condor andino', estado: 'protegido' } };
  },
};

export class EspecieApi {
  async obtenerEspecie(id: string): Promise<unknown> {
    // Acoplamiento directo a axios: cambiar de cliente HTTP rompe esta linea.
    const respuesta = await axios.get(`https://api.vidanatural.org/especies/${id}`);
    return respuesta.data;
  }
}
