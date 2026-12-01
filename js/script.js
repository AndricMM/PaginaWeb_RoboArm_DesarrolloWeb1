const formulario = document.getElementById("formulario");
const mensajeExito = document.getElementById("mensaje-exito");
const mensajeFallo = document.getElementById("mensaje-fallo");
const botonEnviar = formulario.querySelector('button[type="submit"]');

const campos = ["nombre", "correo", "telefono", "institucion", "motivo", "mensaje", "privacidad"];

function obtenerError(campo) {
    const validez = campo.validity;

    if (validez.valid) {
        return "";
    }

    if (validez.valueMissing) {
        if (campo.type === "checkbox") {
            return "Debes aceptar el aviso de privacidad";
        }
        if (campo.tagName === "SELECT") {
            return "Selecciona un motivo de contacto";
        }
        return "Este campo es obligatorio";
    }

    if (validez.typeMismatch && campo.type === "email") {
        return "Escribe un correo electrónico valido (ejemplo: nombre@correo.com)";
    }
    if (validez.tooShort) {
        return "El mensaje debe tener al menos " + campo.minLength + " caracteres (llevas" + campo.value.length + ")";
    }
    return "Revisa este campo";
}

function validarCampo(campo) {
    const error = obtenerError(campo);
    const contenedor = campo.closest(".campo");
    const textoError = document.getElementById("error-" + campo.id);
    textoError.textContent = error;

    if (error) {
        contenedor.classList.add("campo--invalido");
    } else {
        contenedor.classList.remove("campo--invalido");
    }
    return error === "";
}

campos.forEach(function(id) {
    const campo = document.getElementById(id);
    const evento = (campo.type === "checkbox" || campo.tagName === "SELECT") ? "change" : "input";

    campo.addEventListener(evento, function() {
        validarCampo(campo);
    });
});

formulario.addEventListener("submit", function(evento){
    evento.preventDefault();
    mensajeExito.hidden = true;
    mensajeFallo.hidden = true;
    let formularioValido = true;

    campos.forEach(function(id) {
        const campo = document.getElementById(id);
        if (!validarCampo(campo)) {
            formularioValido = false;
        }
    });

    if (!formularioValido) {
        const primerError = formulario.querySelector(".campo--invalido input, .campo--invalido select, .campo--invalido textarea");
        if (primerError) {
            primerError.focus();
        }
        return;
    }

        botonEnviar.disabled = true;

    fetch(formulario.action, {
        method: "POST",
        body: new FormData(formulario),
        headers: { "Accept": "application/json" }
    })
    .then(function (respuesta) {
        if (respuesta.ok) {
            mensajeExito.hidden = false;
            formulario.reset();
        } else {
            mensajeFallo.hidden = false;
        }
    })
    .catch(function () {
        mensajeFallo.hidden = false;
    })
    .finally(function () {
        botonEnviar.disabled = false;
    });
});

const botonTema = document.getElementById("boton-tema");
const iconoTema = document.getElementById("icono-tema");

function aplicarTema(oscuro) {
    document.body.classList.toggle("oscuro", oscuro);
    iconoTema.className = oscuro ? "bi bi-sun-fill" : "bi bi-moon-fill";
    botonTema.setAttribute("aria-label", oscuro ? "Activar modo claro" : "Activar modo oscuro");
}

let temaGuardado = null;
try {
    temaGuardado = localStorage.getItem("tema");
} catch(e) {}

aplicarTema(temaGuardado === "oscuro");

botonTema.addEventListener("click", function() {
    const oscuro = !document.body.classList.contains("oscuro");
    aplicarTema(oscuro);
    try {
        localStorage.setItem("tema", oscuro ? "oscuro" : "claro");
    } catch(e){}
});

const botonMenu = document.getElementById("boton-menu");
const menu = document.getElementById("menu-principal");
const iconoMenu = document.getElementById("icono-menu");
const enIngles = document.documentElement.lang === "en";

function cambiarMenu(abrir) {
    menu.classList.toggle("menu--abierto", abrir);
    botonMenu.setAttribute("aria-expanded", abrir);
    iconoMenu.className = abrir ? "bi bi-x-lg" : "bi bi-list";

    if (enIngles) {
        botonMenu.setAttribute("aria-label", abrir ? "Close menu" : "Open menu");
    } else {
        botonMenu.setAttribute("aria-label", abrir ? "Cerrar menú" : "Abrir menú");
    }
}

botonMenu.addEventListener("click", function () {
    const abierto = menu.classList.contains("menu--abierto");
    cambiarMenu(!abierto);
});

menu.querySelectorAll("a").forEach(function (enlace) {
    enlace.addEventListener("click", function () {
        cambiarMenu(false);
    });
});

const preguntasFaq = document.querySelectorAll(".faq_pregunta");

preguntasFaq.forEach(function (boton) {
    boton.addEventListener("click", function () {
        const abierta = boton.getAttribute("aria-expanded") === "true";
        const respuesta = document.getElementById(boton.getAttribute("aria-controls"));

        boton.setAttribute("aria-expanded", !abierta);
        respuesta.hidden = abierta;
    });
});

if (typeof AOS !== "undefined") {
    AOS.init({
        duration: 800, 
        once: true
    });
}