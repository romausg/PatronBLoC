"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Simula una interfaz de usuario usando la consola (Capa de Presentación).
 */
var Bloc_del_carrito_1 = require("./Bloc del carrito");
var Eventos_del_carrito_1 = require("./Eventos del carrito");
// --- Definición de Modelos (Datos de Ejemplo) ---
var laptop = { id: 1, nombre: "Laptop", precio: 1200 };
var mouse = { id: 2, nombre: "Mouse", precio: 25 };
// --- Inicialización ---
// Crear la instancia del BLoC (la Lógica).
var carrito = new Bloc_del_carrito_1.CarritoBloc();
// Suscribirse a estados del BLoC (La UI empieza a "escuchar").
carrito.suscribir(function (estado) {
    console.log("=========================================");
    console.log("🛒 ESTADO ACTUALIZADO RECIBIDO POR LA UI:");
    console.log(estado);
    console.log("=========================================");
});
// --- Simulación de Interacción (Envío de Eventos) ---
console.log("\n--- INICIO DE SIMULACIÓN DE ACCIONES DE USUARIO ---");
// Acción 1: Agregar Laptop
carrito.enviar(new Eventos_del_carrito_1.EventoAgregarProducto(laptop));
// Acción 2: Agregar Mouse
carrito.enviar(new Eventos_del_carrito_1.EventoAgregarProducto(mouse));
// Acción 3: Agregar otro Mouse (aumenta la cantidad)
carrito.enviar(new Eventos_del_carrito_1.EventoAgregarProducto(mouse));
// Acción 4: Eliminar Laptop
carrito.enviar(new Eventos_del_carrito_1.EventoEliminarProducto(laptop.id));
// Acción 5: Vaciar carrito
carrito.enviar(new Eventos_del_carrito_1.EventoVaciarCarrito());
