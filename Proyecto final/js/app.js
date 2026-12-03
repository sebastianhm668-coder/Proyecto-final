// catalogo de productos
const catalogo = [
    { codigo: "p001", nombre: "hamburguesa", precio: 15000 },
    { codigo: "p002", nombre: "perro caliente", precio: 12000 },
    { codigo: "p003", nombre: "sandwich", precio: 10000 },
    { codigo: "p004", nombre: "papas fritas", precio: 7000 },
    { codigo: "p005", nombre: "bebida", precio: 5000 }
];

// array de objetos para guardar los registros del pedido
let pedido = [];

// referencias a elementos del dom
const selectProducto = document.getElementById("select-producto");
const precioUnitario = document.getElementById("precio-unitario");
const inputCantidad = document.getElementById("input-cantidad");
const subtotalPrevio = document.getElementById("subtotal-previo");
const btnAgregar = document.getElementById("btn-agregar");
const mensajeError = document.getElementById("mensaje-error");
const tablaDetalle = document.getElementById("tabla-detalle");

const totalUnidades = document.getElementById("total-unidades");
const subtotalGeneral = document.getElementById("subtotal-general");
const porcentajeDescuento = document.getElementById("porcentaje-descuento");
const valorDescuento = document.getElementById("valor-descuento");
const totalPagar = document.getElementById("total-pagar");
const btnNuevo = document.getElementById("btn-nuevo");

// funcion para dar formato de moneda
function formatearPesos(valor) {
    return "$" + valor.toLocaleString("es-CO");
}

// funcion 1: cargar opciones del catalogo en el select
function cargarCatalogo() {
    for (let i = 0; i < catalogo.length; i++) {
        const opcion = document.createElement("option");
        opcion.value = catalogo[i].codigo;
        opcion.textContent = catalogo[i].nombre;
        selectProducto.appendChild(opcion);
    }
}

// funcion 2: buscar un producto en el catalogo por codigo
function obtenerProductoSeleccionado() {
    const codigo = selectProducto.value;
    for (let i = 0; i < catalogo.length; i++) {
        if (catalogo[i].codigo === codigo) {
            return catalogo[i];
        }
    }
    return null;
}

// funcion 3: actualizar vista previa de precio unitario y subtotal antes de agregar
function actualizarVistaPrevia() {
    const producto = obtenerProductoSeleccionado();
    const cantidad = Number(inputCantidad.value);

    if (producto === null) {
        precioUnitario.textContent = "$0";
        subtotalPrevio.textContent = "$0";
        return;
    }

    precioUnitario.textContent = formatearPesos(producto.precio);

    if (cantidad > 0 && Number.isInteger(cantidad)) {
        const subtotal = producto.precio * cantidad;
        subtotalPrevio.textContent = formatearPesos(subtotal);
    } else {
        subtotalPrevio.textContent = "$0";
    }
}

// funcion 4: validar entradas y agregar el registro al array del pedido
function registrarProducto() {
    mensajeError.textContent = "";
    const producto = obtenerProductoSeleccionado();
    const valorTexto = inputCantidad.value.trim();
    const cantidad = Number(valorTexto);

    if (producto === null) {
        mensajeError.textContent = "debe seleccionar un producto del catalogo.";
        return;
    }

    if (valorTexto === "" || isNaN(cantidad) || !Number.isInteger(cantidad) || cantidad <= 0) {
        mensajeError.textContent = "la cantidad debe ser un numero entero mayor que cero.";
        return;
    }

    const registro = {
        nombre: producto.nombre,
        precio: producto.precio,
        cantidad: cantidad,
        subtotal: producto.precio * cantidad
    };

    pedido.push(registro);

    // limpiar campos de entrada
    selectProducto.value = "";
    inputCantidad.value = "";
    actualizarVistaPrevia();

    // actualizar tabla y resumen
    renderizarDetalle();
    calcularLiquidacion();
}

// funcion 5: mostrar dinamicamente los registros en la tabla html
function renderizarDetalle() {
    tablaDetalle.innerHTML = "";

    for (let i = 0; i < pedido.length; i++) {
        const fila = document.createElement("tr");

        fila.innerHTML =
            "<td>" + pedido[i].nombre + "</td>" +
            "<td>" + formatearPesos(pedido[i].precio) + "</td>" +
            "<td>" + pedido[i].cantidad + "</td>" +
            "<td>" + formatearPesos(pedido[i].subtotal) + "</td>";

        tablaDetalle.appendChild(fila);
    }
}

// funcion 6: calcular unidades totales, subtotal, descuento y total final
function calcularLiquidacion() {
    let unidades = 0;
    let subtotal = 0;

    for (let i = 0; i < pedido.length; i++) {
        unidades = unidades + pedido[i].cantidad;
        subtotal = subtotal + pedido[i].subtotal;
    }

    let porcentaje = 0;

    if (subtotal >= 100000) {
        porcentaje = 10;
    } else if (subtotal >= 50000) {
        porcentaje = 5;
    } else {
        porcentaje = 0;
    }

    const descuento = subtotal * (porcentaje / 100);
    const total = subtotal - descuento;

    totalUnidades.textContent = unidades;
    subtotalGeneral.textContent = formatearPesos(subtotal);
    porcentajeDescuento.textContent = porcentaje;
    valorDescuento.textContent = formatearPesos(descuento);
    totalPagar.textContent = formatearPesos(total);
}

// funcion 7: reiniciar completamente el pedido
function reiniciarPedido() {
    pedido = [];
    selectProducto.value = "";
    inputCantidad.value = "";
    mensajeError.textContent = "";

    actualizarVistaPrevia();
    renderizarDetalle();
    calcularLiquidacion();
}

// eventos con addEventListener
selectProducto.addEventListener("change", actualizarVistaPrevia);
inputCantidad.addEventListener("input", actualizarVistaPrevia);
btnAgregar.addEventListener("click", registrarProducto);
btnNuevo.addEventListener("click", reiniciarPedido);

// inicializacion al cargar la pagina
cargarCatalogo();