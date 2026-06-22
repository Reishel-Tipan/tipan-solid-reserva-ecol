// Contrato HTTP. El servicio depende de esta abstraccion, no de axios.
// Abierto a extension (nuevos adaptadores), cerrado a modificacion.

export interface HttpClient {
  get<T>(url: string): Promise<T>;
}
