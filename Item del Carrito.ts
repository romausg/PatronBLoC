import { Producto } from "./Producto";
/**
 * Representa un producto dentro del carrito,
 * junto con la cantidad seleccionada.
 */
export interface ItemCarrito {
  producto: Producto;
  cantidad: number;
}
