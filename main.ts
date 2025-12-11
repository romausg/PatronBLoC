/**
 * Simula una interfaz de usuario usando la consola (Capa de Presentación).
 */
import { CarritoBloc } from "./Bloc del carrito";
import { Producto } from "./Producto";
import { EventoAgregarProducto, EventoEliminarProducto, EventoVaciarCarrito } from "./Eventos del carrito";

// --- Definición de Modelos (Datos de Ejemplo) ---
const laptop: Producto = { id: 1, nombre: "Laptop", precio: 1200 };
const mouse: Producto = { id: 2, nombre: "Mouse", precio: 25 };

// --- Inicialización ---
// Crear la instancia del BLoC (la Lógica).
const carrito = new CarritoBloc();

// Suscribirse a estados del BLoC (La UI empieza a "escuchar").
carrito.suscribir((estado) => {
  console.log("=========================================");
  console.log("🛒 ESTADO ACTUALIZADO RECIBIDO POR LA UI:");
  console.log(estado);
  console.log("=========================================");
});

// --- Simulación de Interacción (Envío de Eventos) ---
console.log("\n--- INICIO DE SIMULACIÓN DE ACCIONES DE USUARIO ---");

// Acción 1: Agregar Laptop
carrito.enviar(new EventoAgregarProducto(laptop));

// Acción 2: Agregar Mouse
carrito.enviar(new EventoAgregarProducto(mouse));

// Acción 3: Agregar otro Mouse (aumenta la cantidad)
carrito.enviar(new EventoAgregarProducto(mouse));

// Acción 4: Eliminar Laptop
carrito.enviar(new EventoEliminarProducto(laptop.id));

// Acción 5: Vaciar carrito
carrito.enviar(new EventoVaciarCarrito());