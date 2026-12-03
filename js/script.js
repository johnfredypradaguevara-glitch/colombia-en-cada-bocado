const botonIdioma = document.getElementById("idiomaBtn");

function cambiarIdioma(idioma) {

    const elementos = document.querySelectorAll("[data-es][data-en]");

    elementos.forEach(function(elemento) {

        elemento.textContent = elemento.getAttribute("data-" + idioma);

    });

    const imagenes = document.querySelectorAll("[data-alt-es][data-alt-en]");

    imagenes.forEach(function(imagen) {

        imagen.alt = imagen.getAttribute("data-alt-" + idioma);

    });

    document.documentElement.lang = idioma;
    // Actualizar el saludo según el idioma y la hora
const mensajeHorario = document.getElementById("mensajeHorario");

if (mensajeHorario) {
    const hora = new Date().getHours();

    if (idioma === "en") {
        if (hora >= 5 && hora < 12) {
            mensajeHorario.textContent = "Good morning! Welcome to Colombia in Every Bite.";
        } else if (hora >= 12 && hora < 19) {
            mensajeHorario.textContent = "Good afternoon! Discover the flavors of Colombia.";
        } else {
            mensajeHorario.textContent = "Good evening! Thank you for visiting us.";
        }
    } else {
        if (hora >= 5 && hora < 12) {
            mensajeHorario.textContent = "¡Buenos días! Bienvenido a Colombia en Cada Bocado.";
        } else if (hora >= 12 && hora < 19) {
            mensajeHorario.textContent = "¡Buenas tardes! Descubre los sabores de Colombia.";
        } else {
            mensajeHorario.textContent = "¡Buenas noches! Gracias por visitarnos.";
        }
    }
}

    if (botonIdioma) {

        if (idioma === "es") {
            botonIdioma.textContent = "EN";
        } else {
            botonIdioma.textContent = "ES";
        }

    }

    localStorage.setItem("idioma", idioma);
}


if (botonIdioma) {

    botonIdioma.addEventListener("click", function() {

        const idiomaActual = document.documentElement.lang;

        if (idiomaActual === "es") {
            cambiarIdioma("en");
        } else {
            cambiarIdioma("es");
        }

    });

}


document.addEventListener("DOMContentLoaded", function() {

    const idiomaGuardado = localStorage.getItem("idioma") || "es";

    cambiarIdioma(idiomaGuardado);

});



// SLIDER DE GASTRONOMÍA
let slideActual = 0;
let temporizadorSlider;

function mostrarSlide(numero) {
    const slides = document.querySelectorAll(".slide");

    if (slides.length === 0) return;

    if (numero >= slides.length) {
        slideActual = 0;
    } else if (numero < 0) {
        slideActual = slides.length - 1;
    } else {
        slideActual = numero;
    }

    slides.forEach(function(slide) {
        slide.classList.remove("activo");
    });

    slides[slideActual].classList.add("activo");
}

function cambiarSlide(direccion) {
    mostrarSlide(slideActual + direccion);
    reiniciarTemporizador();
}

function iniciarTemporizador() {
    temporizadorSlider = setInterval(function() {
        mostrarSlide(slideActual + 1);
    }, 4000);
}

function reiniciarTemporizador() {
    clearInterval(temporizadorSlider);
    iniciarTemporizador();
}

document.addEventListener("DOMContentLoaded", function() {
    mostrarSlide(0);
    iniciarTemporizador();
});


// Menú desplegable con mouseover y mouseout
const menuRegiones = document.getElementById("menuRegiones");
const submenuRegiones = document.getElementById("submenuRegiones");

if (menuRegiones && submenuRegiones) {

    menuRegiones.addEventListener("mouseover", function() {
        submenuRegiones.style.display = "block";
    });

    menuRegiones.addEventListener("mouseout", function() {
        submenuRegiones.style.display = "none";
    });

}

// Mensaje personalizado según la hora
document.addEventListener("DOMContentLoaded", function() {
    const mensaje = document.getElementById("mensajeHorario");

    if (!mensaje) return;

    const hora = new Date().getHours();

    if (hora >= 5 && hora < 12) {
        mensaje.textContent = "¡Buenos días! Bienvenido a Colombia en Cada Bocado.";
    } else if (hora >= 12 && hora < 19) {
        mensaje.textContent = "¡Buenas tardes! Descubre los sabores de Colombia.";
    } else {
        mensaje.textContent = "¡Buenas noches! Gracias por visitarnos.";
    }
});
