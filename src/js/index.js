const productosInicio = document.getElementById("productos-inicio");
const heroImg = document.querySelector(".hero-img");

const cargarDestacados = async () => {
    const peticion = await fetch("https://dummyjson.com/products?limit=8");
    const data = await peticion.json();

  
    if (heroImg) {
        const imagenes = data.products.map(p => p.images[0]);
        let indiceActual = 0;

        heroImg.innerHTML = `<img src="${imagenes[0]}" alt="Hero" class="hero-slide">`;
        const img = heroImg.querySelector(".hero-slide");

        setInterval(() => {
           
            setTimeout(() => {
                indiceActual = (indiceActual + 1) % imagenes.length;
                img.src = imagenes[indiceActual];
                img.style.opacity = "1";
            }, 500);
        }, 3000);
    }

   
    if (productosInicio) {
        data.products.slice(0, 4).forEach(info => {
            productosInicio.innerHTML += `
                <div class="producto">
                    <img src="${info.images[0]}" alt="${info.title}">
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

        productosInicio.querySelectorAll(".btn-agregar").forEach(btn => {
            btn.addEventListener("click", () => {
                const id = parseInt(btn.dataset.id);
                const producto = data.products.find(p => p.id === id);
                if (producto) agregarAlCarrito(producto);
            });
        });
    }
};

cargarDestacados();