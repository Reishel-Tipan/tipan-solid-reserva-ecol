// PROBLEMA (antes): ProductBloc viola SRP.
// Tiene DOS razones para cambiar: la gestion del inventario y el envio de correos.
// Si cambia el proveedor de correo, hay que tocar esta clase de inventario.

export interface Producto {
  id: string;
  nombre: string;
  stock: number;
}

export class ProductBloc {
  private productos: Producto[] = [];

  agregarProducto(producto: Producto): void {
    this.productos.push(producto);

    // Responsabilidad ajena: armar y "enviar" el correo aqui mismo.
    const cuerpo = `Se agrego el producto ${producto.nombre} al inventario de la reserva.`;
    console.log(`[EMAIL] Para: admin@vidanatural.org`);
    console.log(`[EMAIL] Asunto: Nuevo producto`);
    console.log(`[EMAIL] Cuerpo: ${cuerpo}`);
  }

  descontarStock(id: string, cantidad: number): void {
    const producto = this.productos.find((p) => p.id === id);
    if (!producto) {
      throw new Error(`Producto ${id} no encontrado`);
    }
    producto.stock -= cantidad;

    // Otra vez logica de correo mezclada con la del inventario.
    const cuerpo = `Quedan ${producto.stock} unidades de ${producto.nombre}.`;
    console.log(`[EMAIL] Para: admin@vidanatural.org`);
    console.log(`[EMAIL] Asunto: Stock actualizado`);
    console.log(`[EMAIL] Cuerpo: ${cuerpo}`);
  }
}
