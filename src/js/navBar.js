// navBar.js
const header = document.getElementById("header");

const navBarHTML = `
<nav class="barra-navegacion">
    <img src="" alt="Logo Tienda">
    <ul class="links">
        <li><a href="/index.html" class="link">Inicio</a></li>
        <li><a href="/pages/Productos.html" class="link">Productos</a></li>
    </ul>
    <div class="icons">
        <i class="fa-solid fa-magnifying-glass" style="color: rgb(255, 193, 7);"></i>
        <a href="/pages/Carrito.html" style="position:relative; color: inherit;">
            <i class="fa-solid fa-cart-shopping" style="color: rgb(255, 193, 7);"></i>
            <span class="cantidad-carrito">0</span>
        </a>
    </div>
</nav>
`;

header.innerHTML = navBarHTML;