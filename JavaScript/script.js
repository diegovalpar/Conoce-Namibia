
let menu = document.querySelector(".menu-desplegable");
let submenu = document.getElementById("submenu-gastronomia");

if (menu && submenu) {

    menu.addEventListener("mouseover", function() {
        submenu.style.display = "block";
    });

    menu.addEventListener("mouseout", function() {
        submenu.style.display = "none";
    });

}

let numero = 0;

let imagenes = [
    "Imágenes/Principal.jpg",
    "Imágenes/Desierto.jpg",
    "Imágenes/ciudad.jpg"
];

let imagen = document.getElementById("imagen-carrusel");
let botonAnterior = document.getElementById("anterior");
let botonSiguiente = document.getElementById("siguiente");

function siguiente() {
    numero = numero + 1;

    if (numero >= imagenes.length) {
        numero = 0;
    }

    imagen.src = imagenes[numero];
}

function anterior() {
    numero = numero - 1;

    if (numero < 0) {
        numero = imagenes.length - 1;
    }

    imagen.src = imagenes[numero];
}

if (imagen && botonAnterior && botonSiguiente) {

    botonSiguiente.addEventListener("click", siguiente);
    botonAnterior.addEventListener("click", anterior);

    setInterval(siguiente, 4000);

}


let hora = new Date().getHours();
let mensaje = document.getElementById("mensaje-bienvenida");

if (mensaje) {

    if (hora < 12) {
        mensaje.textContent = "¡Buenos días! Descubre la magia de Namibia.";
    }
    else if (hora < 18) {
        mensaje.textContent = "¡Buenas tardes! Disfruta la magia de Namibia.";
    }
    else {
        mensaje.textContent = "¡Buenas noches! Sueña con la magia de Namibia.";
    }

}