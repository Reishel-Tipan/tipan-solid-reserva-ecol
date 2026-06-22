// Unica responsabilidad: gestionar el inventario de productos de la reserva.
// No sabe nada de correos ni de ningun otro canal de notificacion.

export interface Producto {
  id: string;
  nombre: string;
  stock: number;
}

export class InventoryService {
  private readonly productos: Producto[] = [];

  agregarProducto(producto: Producto): Producto {
    this.productos.push(producto);
    return producto;
  }

  descontarStock(id: string, cantidad: number): Producto {
    const producto = this.productos.find((p) => p.id === id);
    if (!producto) {
      throw new Error(`Producto ${id} no encontrado`);
    }
    producto.stock -= cantidad;
    return producto;
  }
}
