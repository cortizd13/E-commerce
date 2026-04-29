
const obtenerCarrito = () => JSON.parse(localStorage.getItem("carrito")) || [];
const guardarCarrito = (carrito) => localStorage.setItem("carrito", JSON.stringify(carrito));


const actualizarContador = () => {
    const carrito = obtenerCarrito();
    const total = carrito.reduce((acc, item) => acc + item.cantidad, 0);

    // El span del navbar se carga de forma asíncrona, usamos un pequeño delay
    setTimeout(() => {
        const contador = document.querySelector(".cantidad-carrito");
        if (contador) contador.textContent = total;
    }, 300);
};


const agregarAlCarrito = (producto) => {
    const carrito = obtenerCarrito();
    const existe = carrito.find(item => item.id === producto.id);

    if (existe) {
        existe.cantidad++;
    } else {
        carrito.push({ ...producto, cantidad: 1 });
    }

    guardarCarrito(carrito);
    actualizarContador();
    mostrarToast("¡Producto agregado al carrito!");
};

const mostrarToast = (mensaje) => {
    // Evita duplicados
    const existente = document.querySelector(".toast-carrito");
    if (existente) existente.remove();

    const toast = document.createElement("div");
    toast.className = "toast-carrito";
    toast.innerHTML = `<i class="fa-solid fa-check"></i> ${mensaje}`;
    document.body.appendChild(toast);

    // Animación entrada
    setTimeout(() => toast.classList.add("toast-show"), 10);

    // Salida
    setTimeout(() => {
        toast.classList.remove("toast-show");
        setTimeout(() => toast.remove(), 400);
    }, 2500);
};


const carritoLista   = document.getElementById("carrito-lista");
const subtotalEl     = document.getElementById("subtotal");
const totalEl        = document.getElementById("total");
const btnVaciar      = document.getElementById("btn-vaciar");

if (carritoLista) {

    const calcularTotales = () => {
        const carrito = obtenerCarrito();
        const subtotal = carrito.reduce((acc, item) => acc + item.price * item.cantidad, 0);
        subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
        totalEl.textContent    = `$${subtotal.toFixed(2)}`;
    };

    const renderCarrito = () => {
        const carrito = obtenerCarrito();
        carritoLista.innerHTML = "";

        if (carrito.length === 0) {
            carritoLista.innerHTML = `
                <div class="carrito-vacio">
                    <i class="fa-solid fa-cart-shopping"></i>
                    <p>Tu carrito está vacío</p>
                </div>
            `;
            calcularTotales();
            return;
        }

        carrito.forEach(item => {
            carritoLista.innerHTML += `
                <div class="carrito-item" data-id="${item.id}">
                    <img class="carrito-item-img" src="${item.images[0]}" alt="${item.title}">
                    <div class="carrito-item-info">
                        <h3>${item.title}</h3>
                        <p>${item.category}</p>
                    </div>
                    <div class="qty-wrap">
                        <button class="qty-btn btn-restar" data-id="${item.id}">−</button>
                        <input class="qty-input" value="${item.cantidad}" readonly>
                        <button class="qty-btn btn-sumar" data-id="${item.id}">+</button>
                    </div>
                    <span class="carrito-item-precio">$${(item.price * item.cantidad).toFixed(2)}</span>
                    <button class="btn-eliminar" data-id="${item.id}">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            `;
        });

        calcularTotales();
    };


    carritoLista.addEventListener("click", (e) => {
        const id = parseInt(e.target.closest("[data-id]")?.dataset.id);
        if (!id) return;

        const carrito = obtenerCarrito();
        const index   = carrito.findIndex(item => item.id === id);

    
        if (e.target.closest(".btn-sumar")) {
            carrito[index].cantidad++;
            guardarCarrito(carrito);
            actualizarContador();
            renderCarrito();
            return;
        }

        if (e.target.closest(".btn-restar")) {
            if (carrito[index].cantidad > 1) {
                carrito[index].cantidad--;
            } else {
                carrito.splice(index, 1);
            }
            guardarCarrito(carrito);
            actualizarContador();
            renderCarrito();
            return;
        }

        if (e.target.closest(".btn-eliminar")) {
            carrito.splice(index, 1);
            guardarCarrito(carrito);
            actualizarContador();
            renderCarrito();
        }
    });


    btnVaciar.addEventListener("click", () => {
        guardarCarrito([]);
        actualizarContador();
        renderCarrito();
    });


    renderCarrito();
}


actualizarContador();
