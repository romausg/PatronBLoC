"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CarritoBloc = void 0;
var Eventos_del_carrito_1 = require("./Eventos del carrito");
var Estados_del_carrito_1 = require("./Estados del carrito");
/**
 * CarritoBloc contiene toda la lógica del carrito de compras.
 * Recibe eventos y devuelve estados.
 */
var CarritoBloc = /** @class */ (function () {
    function CarritoBloc() {
        /** Lista interna de productos agregados al carrito */
        this.elementos = [];
        /** Lista de funciones que escuchan cambios de estado */
        this.oyentes = [];
    }
    /**
     * Permite a la "UI" suscribirse a los cambios del carrito.
     */
    CarritoBloc.prototype.suscribir = function (oyente) {
        this.oyentes.push(oyente);
        oyente(this.obtenerEstadoActual()); // Enviar primer estado
    };
    /**
     * Envía un evento al BLoC para procesarlo.
     */
    CarritoBloc.prototype.enviar = function (evento) {
        var nuevoEstado = this.procesarEvento(evento);
        this.notificar(nuevoEstado);
    };
    /**
     * Convierte un evento en un nuevo estado del carrito.
     */
    CarritoBloc.prototype.procesarEvento = function (evento) {
        if (evento instanceof Eventos_del_carrito_1.EventoAgregarProducto) {
            var existente = this.elementos.find(function (item) { return item.producto.id === evento.producto.id; });
            if (existente) {
                existente.cantidad++;
            }
            else {
                this.elementos.push({ producto: evento.producto, cantidad: 1 });
            }
        }
        if (evento instanceof Eventos_del_carrito_1.EventoEliminarProducto) {
            this.elementos = this.elementos.filter(function (item) { return item.producto.id !== evento.productoId; });
        }
        if (evento instanceof Eventos_del_carrito_1.EventoVaciarCarrito) {
            this.elementos = [];
        }
        if (this.elementos.length === 0) {
            return new Estados_del_carrito_1.CarritoVacioEstado();
        }
        var total = this.elementos.reduce(function (acc, item) { return acc + item.producto.precio * item.cantidad; }, 0);
        return new Estados_del_carrito_1.CarritoActualizadoEstado(this.elementos, total);
    };
    /**
     * Envía un estado actualizado a todos los oyentes (UI).
     */
    CarritoBloc.prototype.notificar = function (estado) {
        for (var _i = 0, _a = this.oyentes; _i < _a.length; _i++) {
            var oyente = _a[_i];
            oyente(estado);
        }
    };
    /**
     * Devuelve el estado actual del carrito sin modificar nada.
     */
    CarritoBloc.prototype.obtenerEstadoActual = function () {
        if (this.elementos.length === 0)
            return new Estados_del_carrito_1.CarritoVacioEstado();
        var total = this.elementos.reduce(function (acc, item) { return acc + item.producto.precio * item.cantidad; }, 0);
        return new Estados_del_carrito_1.CarritoActualizadoEstado(this.elementos, total);
    };
    return CarritoBloc;
}());
exports.CarritoBloc = CarritoBloc;
