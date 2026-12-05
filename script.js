// 1. Conectar cada botón "Elegir plan" a WhatsApp con el nombre y precio de su tarjeta
const numeroWhatsApp = "59896915224";
const botonesPlan = document.querySelectorAll(".boton-plan");

botonesPlan.forEach(function (boton) {
    boton.addEventListener("click", function (evento) {
        evento.preventDefault(); // Evita abrir Instagram y redirige a WhatsApp

        // Busca la tarjeta padre y lee su título (h3) y precio (.valor)
        const tarjeta = boton.closest(".tarjeta-precio");
        const nombrePlan = tarjeta.querySelector("h3").textContent;
        const precioPlan = tarjeta.querySelector(".valor").textContent;

        // Arma el mensaje automático y abre WhatsApp en una pestaña nueva
        const mensaje = `Hola, me interesa anotarme al plan ${nombrePlan} (${precioPlan}).`;
        const enlaceWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;

        window.open(enlaceWhatsApp, "_blank");
    });
});

// 2. Permitir abrir y cerrar el submenú "Entrenamiento" al tocarlo en celulares
const itemDesplegable = document.querySelector(".item-desplegable");
const enlaceEntrenamiento = itemDesplegable.querySelector("a");
const sublista = itemDesplegable.querySelector(".sublista");

enlaceEntrenamiento.addEventListener("click", function (evento) {
    // Si estamos en una pantalla chica (celular), alterna mostrar/ocultar la sublista
    if (window.innerWidth <= 768) {
        evento.preventDefault();
        if (sublista.style.display === "block") {
            sublista.style.display = "none";
        } else {
            sublista.style.display = "block";
        }
    }
});