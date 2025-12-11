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
exports.CarritoActualizadoEstado = exports.CarritoVacioEstado = exports.EstadoCarrito = void 0;
/**
 * Clase base que representa un estado posible del carrito.
 */
var EstadoCarrito = /** @class */ (function () {
    function EstadoCarrito() {
    }
    return EstadoCarrito;
}());
exports.EstadoCarrito = EstadoCarrito;
/** Estado: el carrito está completamente vacío */
var CarritoVacioEstado = /** @class */ (function (_super) {
    __extends(CarritoVacioEstado, _super);
    function CarritoVacioEstado() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    return CarritoVacioEstado;
}(EstadoCarrito));
exports.CarritoVacioEstado = CarritoVacioEstado;
/** Estado: el carrito tiene uno o más productos */
var CarritoActualizadoEstado = /** @class */ (function (_super) {
    __extends(CarritoActualizadoEstado, _super);
    function CarritoActualizadoEstado(elementos, total) {
        var _this = _super.call(this) || this;
        _this.elementos = elementos;
        _this.total = total;
        return _this;
    }
    return CarritoActualizadoEstado;
}(EstadoCarrito));
exports.CarritoActualizadoEstado = CarritoActualizadoEstado;
