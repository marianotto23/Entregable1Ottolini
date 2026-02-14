// ===============================
// ENTREGABLE 1 - Simulador Carrito
// ===============================

const IVA = 1.21;

const catalogo = [
  { id: 1, nombre: "Teclado mecánico", precio: 25000 },
  { id: 2, nombre: "Mouse gamer", precio: 15000 },
  { id: 3, nombre: "Auriculares", precio: 30000 },
  { id: 4, nombre: "Pad mouse XL", precio: 12000 },
  { id: 5, nombre: "Soporte monitor", precio: 22000 },
];

let carrito = [];

// ---------- Funciones ----------
function mostrarCatalogo() {
  console.clear();
  console.log("===== CATÁLOGO =====");
  for (let i = 0; i < catalogo.length; i++) {
    const p = catalogo[i];
    console.log(`#${p.id} - ${p.nombre} - $${p.precio}`);
  }
  console.log("====================");
  alert("Catálogo mostrado en consola ✅\n\n(Abrí la consola con F12 → Console)");
}

function agregarProducto() {
  let lista = "PRODUCTOS DISPONIBLES:\n\n";
  for (let i = 0; i < catalogo.length; i++) {
    const p = catalogo[i];
    lista += `${p.id}) ${p.nombre} - $${p.precio}\n`;
  }

  const idElegido = Number(prompt(lista + "\nIngresá el ID del producto:"));
  if (!Number.isFinite(idElegido)) {
    alert("ID inválido. Tenés que ingresar un número.");
    return;
  }

  const producto = catalogo.find((p) => p.id === idElegido);
  if (!producto) {
    alert("No existe un producto con ese ID.");
    return;
  }

  const cantidad = Number(prompt(`¿Cuántos "${producto.nombre}" querés agregar?`));
  if (!Number.isFinite(cantidad) || cantidad <= 0) {
    alert("Cantidad inválida. Debe ser un número mayor a 0.");
    return;
  }

  const itemExistente = carrito.find((item) => item.id === producto.id);
  if (itemExistente) itemExistente.cantidad += cantidad;
  else carrito.push({ id: producto.id, nombre: producto.nombre, precio: producto.precio, cantidad });

  alert(`Agregado ✅\n\n${cantidad} x ${producto.nombre}`);
  console.log("Producto agregado:", producto.nombre, "x", cantidad);
}

function mostrarCarritoEnConsola() {
  console.clear();

  if (carrito.length === 0) {
    console.log("El carrito está vacío.");
    alert("El carrito está vacío 🛒");
    return;
  }

  console.log("===== CARRITO =====");
  let subtotal = 0;

  for (let i = 0; i < carrito.length; i++) {
    const item = carrito[i];
    const totalItem = item.precio * item.cantidad;
    subtotal += totalItem;
    console.log(`#${item.id} - ${item.nombre} | $${item.precio} x ${item.cantidad} = $${totalItem}`);
  }

  const totalConIva = Math.round(subtotal * IVA);

  console.log("===================");
  console.log("Subtotal:", `$${subtotal}`);
  console.log("Total con IVA (21%):", `$${totalConIva}`);
  alert("Carrito mostrado en consola ✅");
}

function eliminarProducto() {
  if (carrito.length === 0) {
    alert("No podés eliminar: el carrito está vacío.");
    return;
  }

  let lista = "CARRITO ACTUAL:\n\n";
  for (let i = 0; i < carrito.length; i++) {
    const item = carrito[i];
    lista += `${item.id}) ${item.nombre} (cantidad: ${item.cantidad})\n`;
  }

  const idEliminar = Number(prompt(lista + "\nIngresá el ID a eliminar:"));
  if (!Number.isFinite(idEliminar)) {
    alert("ID inválido.");
    return;
  }

  const index = carrito.findIndex((item) => item.id === idEliminar);
  if (index === -1) {
    alert("Ese ID no está en el carrito.");
    return;
  }

  const confirmado = confirm(`¿Seguro que querés eliminar "${carrito[index].nombre}" del carrito?`);
  if (!confirmado) {
    alert("No se eliminó nada.");
    return;
  }

  const eliminado = carrito.splice(index, 1);
  alert(`Eliminado ✅\n\n${eliminado[0].nombre}`);
  console.log("Producto eliminado:", eliminado[0].nombre);
}

function finalizarCompra() {
  if (carrito.length === 0) {
    alert("No podés finalizar: el carrito está vacío.");
    return;
  }

  let subtotal = 0;
  for (let i = 0; i < carrito.length; i++) {
    subtotal += carrito[i].precio * carrito[i].cantidad;
  }
  const totalConIva = Math.round(subtotal * IVA);

  const ok = confirm(
    "RESUMEN DE COMPRA\n\n" +
    `Subtotal: $${subtotal}\n` +
    `Total con IVA (21%): $${totalConIva}\n\n` +
    "¿Confirmás la compra?"
  );

  if (ok) {
    alert("Compra realizada ✅\n\n¡Gracias!");
    console.log("Compra confirmada. Total con IVA:", totalConIva);
    carrito = [];
  } else {
    alert("Compra cancelada.");
  }
}

// ---------- Eventos ----------
alert("Bienvenido al simulador 🛒\n\nUsá los botones y mirá la consola (F12).");

document.getElementById("btnCatalogo").addEventListener("click", mostrarCatalogo);
document.getElementById("btnAgregar").addEventListener("click", agregarProducto);
document.getElementById("btnCarrito").addEventListener("click", mostrarCarritoEnConsola);
document.getElementById("btnEliminar").addEventListener("click", eliminarProducto);
document.getElementById("btnFinalizar").addEventListener("click", finalizarCompra);
