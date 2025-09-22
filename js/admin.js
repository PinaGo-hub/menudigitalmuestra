let carrito = [];

// Cargar carrito desde localStorage
if (localStorage.getItem("carrito")) {
  carrito = JSON.parse(localStorage.getItem("carrito"));
  actualizarCarrito();
}







// Lista de productos
const productos = [
  { id: 1, nombre: "Hamburguesa sencilla", precio: 180, imagen: "img/HAMBURGUESA1.png" },
  { id: 2, nombre: "Hamburguesa doble carne", precio: 250, imagen: "img/HAMBURGUESA2.png" },
  { id: 3, nombre: "Hamburguesa triple carne", precio: 290, imagen: "img/HAMBURGUESA3.png" },
  { id: 3, nombre: "Hamburguesa triple carne", precio: 290, imagen: "img/HAMBURGUESA3.png" },
  { id: 3, nombre: "Hamburguesa triple carne", precio: 290, imagen: "img/HAMBURGUESA3.png" },
  { id: 3, nombre: "Hamburguesa triple carne", precio: 290, imagen: "img/HAMBURGUESA1.png" },
  

  { id: 1, nombre: "Hamburguesa sencilla", precio: 180, imagen: "img/HAMBURGUESA1.png" },
  { id: 2, nombre: "Hamburguesa doble carne", precio: 250, imagen: "img/HAMBURGUESA2.png" },
  { id: 3, nombre: "Hamburguesa triple carne", precio: 290, imagen: "img/HAMBURGUESA3.png" },
  { id: 3, nombre: "Hamburguesa triple carne", precio: 290, imagen: "img/HAMBURGUESA3.png" },
  { id: 3, nombre: "Hamburguesa triple carne", precio: 290, imagen: "img/HAMBURGUESA2.png" },
  { id: 3, nombre: "Hamburguesa triple carne", precio: 290, imagen: "img/HAMBURGUESA1.png" },
  
   { id: 1, nombre: "Hamburguesa sencilla", precio: 180, imagen: "img/HAMBURGUESA1.png" },
  { id: 2, nombre: "Hamburguesa doble carne", precio: 250, imagen: "img/HAMBURGUESA2.png" },
  { id: 3, nombre: "Hamburguesa triple carne", precio: 290, imagen: "img/HAMBURGUESA3.png" },
  { id: 3, nombre: "Hamburguesa triple carne", precio: 290, imagen: "img/HAMBURGUESA3.png" },
  { id: 3, nombre: "Hamburguesa triple carne", precio: 290, imagen: "img/HAMBURGUESA2.png" },
  { id: 3, nombre: "Hamburguesa triple carne", precio: 290, imagen: "img/HAMBURGUESA1.png" },

  { id: 4, nombre: "Hamburguesa con bacon", precio: 320, imagen: "img/HAMBURGUESA4.png" },





];










// Renderizar cards dentro de tu #productos-container
const contenedor = document.getElementById("productos-container");
productos.forEach((producto) => {
  const col = document.createElement("div");
  col.className = "col s12 m4";
  col.setAttribute("data-aos", "fade-up");
  col.innerHTML = `
    <div class="card hoverable" style="border-radius:10px; height:auto;">
      <div class="card-image">
        <img src="${producto.imagen}" style="height:220px; object-fit:cover; border-radius:10px 10px 0 0;">
      </div>
      <div class="card-content center-align" style="padding:10px;">
        <span class="card-title" style="font-size:18px;">${producto.nombre}</span>
        <p style="margin:5px 0;">L.${producto.precio}</p>
      </div>
      <div class="card-action center teal orange" style="border-radius:0 0 10px 10px;">
        <a href="#!" class="white-text" onclick="abrirPersonalizar(${producto.id})">
          Personalizar & Agregar
        </a>
      </div>
    </div>
  `;
  contenedor.appendChild(col);
});

let productoSeleccionado = null;

// Abrir modal de personalización
function abrirPersonalizar(id) {
  productoSeleccionado = productos.find((p) => p.id === id);
  document.getElementById("modal-titulo").innerText = `Personalizar: ${productoSeleccionado.nombre}`;

  // Limpiar selecciones anteriores
  document.querySelectorAll('input[name="complemento"]').forEach(i => i.checked = false);
  document.querySelectorAll('input[name="refresco"]').forEach(i => i.checked = false);
  document.querySelectorAll('input[name="sabor"]').forEach(i => i.checked = false);

  M.Modal.getInstance(document.getElementById("personalizarModal")).open();
}

// Confirmar y agregar al carrito
function confirmarPersonalizacion() {
  const complemento = document.querySelector('input[name="complemento"]:checked')?.value;
  const refresco = document.querySelector('input[name="refresco"]:checked')?.value;
  const sabor = document.querySelector('input[name="sabor"]:checked')?.value;

  if (!complemento || !refresco || !sabor) {
    Swal.fire({
      icon: "warning",
      title: "Oops...",
      text: "Debes seleccionar un complemento, un refresco y un sabor",
      timer: 1800,
      showConfirmButton: false,
      toast: true,
      position: "top-end",
    });
    return;
  }

  // Agregar al carrito con cantidad = 1
  carrito.push({
    ...productoSeleccionado,
    complementos: complemento,
    refresco: refresco,
    sabor: sabor,
    cantidad: 1
  });

  actualizarCarrito();
  M.Modal.getInstance(document.getElementById("personalizarModal")).close();

  Swal.fire({
    icon: "success",
    title: "¡Agregado!",
    text: `${productoSeleccionado.nombre} con ${complemento} y ${refresco} (${sabor})`,
    timer: 1500,
    showConfirmButton: false,
    toast: true,
    position: "top-end",
    background: "#28a745",
    color: "white",
  });
}

// Actualizar carrito
function actualizarCarrito() {
  const cont = document.getElementById("carrito-items");
  cont.innerHTML = "";
  let total = 0;

  carrito.forEach((item, i) => {
    const subtotal = item.precio * item.cantidad;
    total += subtotal;

    cont.innerHTML += `
      <div class="carrito-item" style="display:flex; align-items:center; margin-bottom:10px; border-bottom:1px solid #ddd; padding:8px 0;">
        <img src="${item.imagen}" alt="${item.nombre}" style="width:50px; height:50px; object-fit:cover; border-radius:8px; margin-right:10px;">
        <div style="flex:1">
          <strong>${item.nombre}</strong><br>
          <span>${item.complementos}, ${item.refresco} (${item.sabor})</span><br>
          <span>Cant: ${item.cantidad} | L.${item.precio} c/u</span><br>
          <b>Subtotal: L.${subtotal}</b>
        </div>
        <button onclick="eliminarDelCarrito(${i})" style="background:red; color:white; border:none; padding:4px 8px; border-radius:5px; cursor:pointer;">×</button>
      </div>
    `;
  });

  document.getElementById("cartTotal").innerText = `Total: L.${total}`;
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Eliminar producto del carrito
function eliminarDelCarrito(i) {
  carrito.splice(i, 1);
  actualizarCarrito();
}

// Enviar cotización por WhatsApp
function cotizarWhatsApp() {
  if (carrito.length === 0) {
    Swal.fire({
      icon: "warning",
      title: "Carrito vacío",
      text: "Agrega productos antes de cotizar",
      timer: 1800,
      showConfirmButton: false,
      toast: true,
      position: "top-end",
    });
    return;
  }

  let mensaje = " *Pedido desde la Tienda Online*%0A%0A";
  let total = 0;

  carrito.forEach((item) => {
    const subtotal = item.precio * item.cantidad;
    total += subtotal;
    mensaje += `-> ${item.nombre} x${item.cantidad}%0A`;
    mensaje += `-> Complemento: ${item.complementos}%0A`;
    mensaje += `-> Refresco: ${item.refresco} (${item.sabor})%0A`;
    mensaje += `-> Subtotal: L.${subtotal}%0A%0A`;
  });

  mensaje += `--------------------%0A`;
  mensaje += `-> *TOTAL: L.${total}*%0A%0A`;
  mensaje += `-> Enviado desde mi carrito en la Tienda Online`;

  const numero = "50498174113"; // tu número de WhatsApp
  const url = `https://wa.me/${numero}?text=${mensaje}`;
  window.open(url, "_blank");
}

// Inicializar Materialize y AOS
document.addEventListener("DOMContentLoaded", function () {
  M.Sidenav.init(document.querySelectorAll(".sidenav"));
  M.Modal.init(document.querySelectorAll(".modal"));
  AOS.init({ duration: 1000, once: true });
});




