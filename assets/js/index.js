
console.log("index.js cargado");

// Tomamos solo 3 propiedades de cada arreglo
const primerasVenta = propiedades_venta.slice(0, 3);
const primerasAlquiler = propiedades_alquiler.slice(0, 3);

// Renderizamos en sus contenedores
renderPropiedades(primerasVenta, "contenedorVenta");
renderPropiedades(primerasAlquiler, "contenedorAlquiler");