const numeroWhatsApp = "59896915224";

// 1. Botones "Elegir plan" (lee automáticamente el nombre y precio de cada tarjeta)
const botonesPlan = document.querySelectorAll(".boton-plan");

botonesPlan.forEach(function (boton) {
    boton.addEventListener("click", function (evento) {
        evento.preventDefault();

        const tarjeta = boton.closest(".tarjeta-precio");
        const nombrePlan = tarjeta.querySelector("h3").textContent;
        const precioPlan = tarjeta.querySelector(".valor").textContent;

        const mensaje = `Hola, me interesa anotarme al plan ${nombrePlan} (${precioPlan}).`;
        const enlaceWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;

        window.open(enlaceWhatsApp, "_blank");
    });
});

// 2. Botón "Consultar próximas fechas" de Formación de Instructores
const botonCurso = document.querySelector("#cursos .boton-curso");

if (botonCurso) {
    botonCurso.addEventListener("click", function (evento) {
        evento.preventDefault();

        const mensajeCurso = "Hola, me interesa el Curso de Formación de Instructores de Fitboxing. ¿Cuáles son las próximas fechas y requisitos?";
        const enlaceWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensajeCurso)}`;

        window.open(enlaceWhatsApp, "_blank");
    });
}

// 3. Menú desplegable táctil en celulares
const itemDesplegable = document.querySelector(".item-desplegable");
const enlaceEntrenamiento = itemDesplegable.querySelector("a");
const sublista = itemDesplegable.querySelector(".sublista");

enlaceEntrenamiento.addEventListener("click", function (evento) {
    if (window.innerWidth <= 768) {
        evento.preventDefault();
        sublista.style.display = (sublista.style.display === "block") ? "none" : "block";
    }
});