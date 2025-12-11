import { ItemCarrito } from "./Item del Carrito";
/**
 * Clase base que representa un estado posible del carrito.
 */
export abstract class EstadoCarrito {}

/** Estado: el carrito está completamente vacío */
export class CarritoVacioEstado extends EstadoCarrito {}

/** Estado: el carrito tiene uno o más productos */
export class CarritoActualizadoEstado extends EstadoCarrito {
  constructor(public elementos: ItemCarrito[], public total: number) {
    super();
  }
}
