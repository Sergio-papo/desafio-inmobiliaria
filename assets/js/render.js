
console.log("render.js cargado");

function renderPropiedades(lista, contenedorId) {
  const contenedor = document.getElementById(contenedorId);
  contenedor.innerHTML = ""; 

  for (const prop of lista) {
    let permiteFumar = "";
    let permiteMascotas = "";

    // Condición para fumar
    if (prop.smoke === true) {
      permiteFumar = `<p class="text-success"><i class="fas fa-smoking"></i> Permitido fumar</p>`;
    } else {
      permiteFumar = `<p class="text-danger"><i class="fas fa-smoking-ban"></i> No se permite fumar</p>`;
    }

    // Condición para mascotas
    if (prop.pets === true) {
      permiteMascotas = `<p class="text-success"><i class="fas fa-paw"></i> Mascotas permitidas</p>`;
    } else {
      permiteMascotas = `<p class="text-danger"><i class="fas fa-ban"></i> No se permiten mascotas</p>`;
    }

    const card = `
      <div class="col-md-4 mb-4">
        <div class="card">
          <img src="${prop.src}" class="card-img-top" alt="${prop.nombre}">
          <div class="card-body">
            <h5 class="card-title">${prop.nombre}</h5>
            <p class="card-text">${prop.descripcion}</p>
            <p><i class="fas fa-map-marker-alt"></i> ${prop.ubicacion}</p>
            <p>
              <i class="fas fa-bed"></i> ${prop.habitaciones} Habitaciones
            </p>
            <p><i class="fas fa-dollar-sign"></i> ${prop.costo}</p>
            ${permiteFumar}
            ${permiteMascotas}
          </div>
        </div>
      </div>
    `;

    contenedor.innerHTML += card;
  }
}