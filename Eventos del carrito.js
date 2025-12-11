"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventoVaciarCarrito = exports.EventoEliminarProducto = exports.EventoAgregarProducto = exports.EventoCarrito = void 0;
/**
 * Clase base abstracta de todos los eventos
 * relacionados con acciones dentro del carrito.
 */
var EventoCarrito = /** @class */ (function () {
    function EventoCarrito() {
    }
    return EventoCarrito;
}());
exports.EventoCarrito = EventoCarrito;
/** Evento: agregar un producto */
var EventoAgregarProducto = /** @class */ (function (_super) {
    __extends(EventoAgregarProducto, _super);
    function EventoAgregarProducto(producto) {
        var _this = _super.call(this) || this;
        _this.producto = producto;
        return _this;
    }
    return EventoAgregarProducto;
}(EventoCarrito));
exports.EventoAgregarProducto = EventoAgregarProducto;
/** Evento: eliminar un producto por id */
var EventoEliminarProducto = /** @class */ (function (_super) {
    __extends(EventoEliminarProducto, _super);
    function EventoEliminarProducto(productoId) {
        var _this = _super.call(this) || this;
        _this.productoId = productoId;
        return _this;
    }
    return EventoEliminarProducto;
}(EventoCarrito));
exports.EventoEliminarProducto = EventoEliminarProducto;
/** Evento: vaciar todo el carrito */
var EventoVaciarCarrito = /** @class */ (function (_super) {
    __extends(EventoVaciarCarrito, _super);
    function EventoVaciarCarrito() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    return EventoVaciarCarrito;
}(EventoCarrito));
exports.EventoVaciarCarrito = EventoVaciarCarrito;
