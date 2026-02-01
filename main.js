const URL_API = 'https://dummyjson.com/products';
const cuadricula = document.getElementById('cuadricula-productos');
const entradaBusqueda = document.getElementById('buscador');
const ventanaModal = document.getElementById('ventana-modal');
const cuerpoDetalle = document.getElementById('cuerpo-detalle');
const tituloVentana = document.getElementById('titulo-ventana');


const traducirCategoria = (cat) => {
    const diccionario = {
        'beauty': 'Belleza',
        'fragrances': 'Fragancias',
        'furniture': 'Muebles',
        'groceries': 'Comestibles'
    };
    return diccionario[cat] || cat;
};

async function cargarProductos() {
    tituloVentana.innerText = "Productos Principales";
    try {
        const respuesta = await fetch(`${URL_API}?limit=12`);
        const datos = await respuesta.json();
        renderizarTarjetas(datos.products);
    } catch (error) { console.error("Error:", error); }
}

async function buscarProductos(termino) {
    if (!termino) return cargarProductos();
    tituloVentana.innerText = `Resultados para: "${termino}"`;
    const respuesta = await fetch(`${URL_API}/search?q=${termino}`);
    const datos = await respuesta.json();
    renderizarTarjetas(datos.products);
}


async function verDetalle(id) {
    const respuesta = await fetch(`${URL_API}/${id}`);
    const p = await respuesta.json();
    
    cuerpoDetalle.innerHTML = `
        <div style="text-align:center">
            <h2 style="color:#8a3030">${p.title}</h2>
            <img src="${p.thumbnail}" style="width:100%; max-height:200px; object-fit:contain;">
        </div>
        <p><span class="etiqueta">Descripción:</span> ${p.description}</p>
        <p><span class="etiqueta">Marca:</span> ${p.brand || 'No mencionada'}</p>
        <div class="precio">Precio: $${p.price}</div>
        <hr>
        <h4>Opiniones de Clientes</h4>
        ${p.reviews.map(op => `
            <div class="caja-opinion">
                <strong>⭐ Calificación: ${op.rating}</strong>
                <p>"${op.comment}"</p>
                <small>— ${op.reviewerName}</small>
            </div>
        `).join('')}
    `;
    ventanaModal.style.display = "block";
}

function renderizarTarjetas(productos) {
    cuadricula.innerHTML = "";
    productos.forEach(p => {
        const tarjeta = document.createElement('div');
        tarjeta.className = 'tarjeta';
        tarjeta.innerHTML = `
            <img src="${p.thumbnail}" alt="${p.title}">
            <h3>${p.title}</h3>
            <div class="precio">$${p.price}</div>
            <p><span class="etiqueta">Categoría:</span> ${traducirCategoria(p.category)}</p>
            <p><span class="etiqueta">Calificación:</span> ⭐ ${p.rating}</p>
        `;
        tarjeta.onclick = () => verDetalle(p.id);
        cuadricula.appendChild(tarjeta);
    });
}


entradaBusqueda.addEventListener('input', (e) => buscarProductos(e.target.value));
document.querySelector('.boton-cerrar').onclick = () => ventanaModal.style.display = "none";
window.onclick = (e) => { if(e.target == ventanaModal) ventanaModal.style.display = "none"; };

cargarProductos();