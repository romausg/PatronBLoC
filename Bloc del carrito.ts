import { EventoCarrito, EventoAgregarProducto, EventoEliminarProducto, EventoVaciarCarrito } from "./Eventos del carrito";
import { EstadoCarrito, CarritoVacioEstado, CarritoActualizadoEstado } from "./Estados del carrito";
import { ItemCarrito } from "./Item del Carrito";
/**
 * CarritoBloc contiene toda la lógica del carrito de compras.
 * Recibe eventos y devuelve estados.
 */
export class CarritoBloc {

  /** Lista interna de productos agregados al carrito */
  private elementos: ItemCarrito[] = [];

  /** Lista de funciones que escuchan cambios de estado */
  private oyentes: Array<(estado: EstadoCarrito) => void> = [];

  /**
   * Permite a la "UI" suscribirse a los cambios del carrito.
   */
  suscribir(oyente: (estado: EstadoCarrito) => void) {
    this.oyentes.push(oyente);
    oyente(this.obtenerEstadoActual()); // Enviar primer estado
  }

  /**
   * Envía un evento al BLoC para procesarlo.
   */
  enviar(evento: EventoCarrito) {
    const nuevoEstado = this.procesarEvento(evento);
    this.notificar(nuevoEstado);
  }

  /**
   * Convierte un evento en un nuevo estado del carrito.
   */
  private procesarEvento(evento: EventoCarrito): EstadoCarrito {

    if (evento instanceof EventoAgregarProducto) {
      const existente = this.elementos.find(
        (item) => item.producto.id === evento.producto.id
      );

      if (existente) {
        existente.cantidad++;
      } else {
        this.elementos.push({ producto: evento.producto, cantidad: 1 });
      }
    }

    if (evento instanceof EventoEliminarProducto) {
      this.elementos = this.elementos.filter(
        (item) => item.producto.id !== evento.productoId
      );
    }

    if (evento instanceof EventoVaciarCarrito) {
      this.elementos = [];
    }

    if (this.elementos.length === 0) {
      return new CarritoVacioEstado();
    }

    const total = this.elementos.reduce(
      (acc, item) => acc + item.producto.precio * item.cantidad,
      0
    );

    return new CarritoActualizadoEstado(this.elementos, total);
  }

  /**
   * Envía un estado actualizado a todos los oyentes (UI).
   */
  private notificar(estado: EstadoCarrito) {
    for (const oyente of this.oyentes) {
      oyente(estado);
    }
  }

  /**
   * Devuelve el estado actual del carrito sin modificar nada.
   */
  private obtenerEstadoActual(): EstadoCarrito {
    if (this.elementos.length === 0) return new CarritoVacioEstado();

    const total = this.elementos.reduce(
      (acc, item) => acc + item.producto.precio * item.cantidad,
      0
    );

    return new CarritoActualizadoEstado(this.elementos, total);
  }
}
