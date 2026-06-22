// Orquestador: coordina inventario y notificaciones, pero delega cada
// responsabilidad en su servicio. Recibe ambos por constructor (bajo acoplamiento).

import { InventoryService, Producto } from './inventory-service.js';
import { NotificationService } from './notification-service.js';

export class ProductManager {
  constructor(
    private readonly inventario: InventoryService,
    private readonly notificador: NotificationService,
  ) {}

  agregarProducto(producto: Producto): void {
    this.inventario.agregarProducto(producto);
    this.notificador.enviar(
      'Nuevo producto',
      `Se agrego el producto ${producto.nombre} al inventario de la reserva.`,
    );
  }

  descontarStock(id: string, cantidad: number): void {
    const producto = this.inventario.descontarStock(id, cantidad);
    this.notificador.enviar(
      'Stock actualizado',
      `Quedan ${producto.stock} unidades de ${producto.nombre}.`,
    );
  }
}
