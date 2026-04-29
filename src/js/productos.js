const productosContenedor = document.querySelector(".productos-contenedor");
const categoriasContainer = document.querySelector(".categorias");
const paginacionContenedor = document.querySelector(".pages");

let todosLosProductos = [];
let productosFiltrados = [];
let paginaActual = 1;
const PRODUCTOS_POR_PAGINA = 8;

const renderProductos = (productos) => {
    const inicio = (paginaActual - 1) * PRODUCTOS_POR_PAGINA;
    const fin = inicio + PRODUCTOS_POR_PAGINA;
    const paginados = productos.slice(inicio, fin);

    productosContenedor.innerHTML = "";
    paginados.forEach(info => {
        productosContenedor.innerHTML += `
            <div class="producto">
                <img src="${info.images[0]}" alt="Imagen ${info.title}">
                <div class="producto-info">
                    <h3>${info.title}</h3>
                    <p>$${info.price}</p>
                    <button class="btn btn-agregar" data-id="${info.id}">
                        <i class="fa-solid fa-cart-plus"></i> Agregar
                    </button>
                </div>
            </div>
        `;
    });

    // Evento en los botones agregar
    productosContenedor.querySelectorAll(".btn-agregar").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = parseInt(btn.dataset.id);
            const producto = todosLosProductos.find(p => p.id === id);
            if (producto) agregarAlCarrito(producto);
        });
    });

    renderPaginacion(productos.length);
};

const renderPaginacion = (totalProductos) => {
    const totalPaginas = Math.ceil(totalProductos / PRODUCTOS_POR_PAGINA);

    paginacionContenedor.innerHTML = `
        <button class="btn-pages" id="btn-anterior">&lt;</button>
    `;

    for (let i = 1; i <= totalPaginas; i++) {
        paginacionContenedor.innerHTML += `
            <button class="btn-pages btn-numero ${i === paginaActual ? "activo" : ""}" 
                data-pagina="${i}">${i}
            </button>
        `;
    }

    paginacionContenedor.innerHTML += `
        <button class="btn-pages" id="btn-siguiente">&gt;</button>
    `;

    document.querySelector("#btn-anterior").disabled = paginaActual === 1;
    document.querySelector("#btn-siguiente").disabled = paginaActual === totalPaginas;
};

const filtrarProductos = (e) => {
    const checkboxTodos = document.querySelector("#todos");
    const checkboxes = document.querySelectorAll(".categorias input[type='checkbox']:not(#todos)");

    if (e.target.id === "todos") {
        checkboxes.forEach(cb => cb.checked = false);
        productosFiltrados = todosLosProductos;
    } else {
        checkboxTodos.checked = false;

        const seleccionadas = [...checkboxes]
            .filter(cb => cb.checked)
            .map(cb => cb.id);

        productosFiltrados = seleccionadas.length === 0
            ? todosLosProductos
            : todosLosProductos.filter(p => seleccionadas.includes(p.category));
    }

    paginaActual = 1;
    renderProductos(productosFiltrados);
};

const manejarPaginacion = (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    const totalPaginas = Math.ceil(productosFiltrados.length / PRODUCTOS_POR_PAGINA);

    if (btn.id === "btn-anterior" && paginaActual > 1) {
        paginaActual--;
    } else if (btn.id === "btn-siguiente" && paginaActual < totalPaginas) {
        paginaActual++;
    } else if (btn.dataset.pagina) {
        paginaActual = parseInt(btn.dataset.pagina);
    }

    renderProductos(productosFiltrados);
    window.scrollTo({ top: 0, behavior: "smooth" });
};

const api = async () => {
    const peticion = await fetch("https://dummyjson.com/products");
    const data = await peticion.json();

    todosLosProductos = data.products;
    productosFiltrados = todosLosProductos;

    const categorias = [...new Set(data.products.map(p => p.category))];

    categoriasContainer.innerHTML = `
        <div class="checkout">
            <input type="checkbox" id="todos" checked>
            <label for="todos">Todos</label>
        </div>
    `;

    categorias.forEach(category => {
        categoriasContainer.innerHTML += `
            <div class="checkout">
                <input type="checkbox" id="${category}">
                <label for="${category}">${category}</label>
            </div>
        `;
    });

    renderProductos(productosFiltrados);

    categoriasContainer.addEventListener("change", filtrarProductos);
    paginacionContenedor.addEventListener("click", manejarPaginacion);
};

api();
