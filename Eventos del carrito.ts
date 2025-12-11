import { Producto } from "./Producto";
/**
 * Clase base abstracta de todos los eventos
 * relacionados con acciones dentro del carrito.
 */
export abstract class EventoCarrito {}

/** Evento: agregar un producto */
export class EventoAgregarProducto extends EventoCarrito {
  constructor(public producto: Producto) {
    super();
  }
}

/** Evento: eliminar un producto por id */
export class EventoEliminarProducto extends EventoCarrito {
  constructor(public productoId: number) {
    super();
  }
}

/** Evento: vaciar todo el carrito */
export class EventoVaciarCarrito extends EventoCarrito {}
