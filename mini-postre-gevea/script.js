/* =====================================================
   MINI POSTRE GEVEA
   JavaScript
   ===================================================== */


/* ================= MENÚ MÓVIL ================= */

const menu = document.getElementById("menu");
const nav = document.getElementById("nav");


menu.addEventListener("click", () => {

    nav.classList.toggle("active");

});


/* Cerrar menú al seleccionar una opción */

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("active");

    });

});


/* ================= CARRITO ================= */

let cantidad = 0;

const cartNumber =
    document.getElementById("cartNumber");


function agregar(producto) {

    cantidad++;

    cartNumber.textContent = cantidad;

    alert(
        "🍰 " +
        producto +
        " fue agregado a tu pedido."
    );

}


/* ================= FORMULARIO ================= */

const formulario =
    document.getElementById("formulario");


formulario.addEventListener("submit", function(event) {

    event.preventDefault();


    const nombre =
        document.getElementById("nombre").value;

    const pedido =
        document.getElementById("pedido").value;

    const telefono =
        document.getElementById("telefono").value;


    alert(

        "¡Gracias, " +
        nombre +
        "! 🇵🇦\n\n" +

        "Tu pedido de " +
        pedido +
        " ha sido recibido.\n\n" +

        "Nos comunicaremos contigo al número " +
        telefono +
        ". 🍰"

    );


    formulario.reset();

});


/* ================= AÑO ================= */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* ================= ANIMACIÓN AL SCROLL ================= */

const productos =
    document.querySelectorAll(".product");


const observer =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";

                }

            });

        },

        {
            threshold: 0.15
        }

    );


productos.forEach(producto => {

    producto.style.opacity = "0";

    producto.style.transform =
        "translateY(30px)";

    producto.style.transition =
        "opacity .6s ease, transform .6s ease";

    observer.observe(producto);

});


/* ================= FAVORITOS ================= */

document.querySelectorAll(".favorite").forEach(boton => {

    boton.addEventListener("click", function() {

        if (this.textContent === "♥") {

            this.textContent = "♥";

            this.style.background = "#c9796c";

            this.style.color = "white";

        } else {

            this.textContent = "♥";

        }

    });

});