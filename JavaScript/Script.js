/* Esta función muestra el popup solo si el usuario aún no ha elegido */
function comprobarCookies() {
    let decision = localStorage.getItem("decisionCookies");

    if (decision === null) {
        document.getElementById("cookiePopup").style.display = "block";
        document.getElementById("cookieOverlay").style.display = "block";
    }
}

/* Guarda que el usuario acepta las cookies */
function aceptarCookies() {
    localStorage.setItem("decisionCookies", "aceptadas");
    document.getElementById("cookiePopup").style.display = "none";
    document.getElementById("cookieOverlay").style.display = "none";
}

/* Guarda que el usuario rechaza las cookies */
function rechazarCookies() {
    localStorage.setItem("decisionCookies", "rechazadas");
    document.getElementById("cookiePopup").style.display = "none";
    document.getElementById("cookieOverlay").style.display = "none";
}

/* Cierra el popup con la X */
function cerrarPopup() {
    document.getElementById("cookiePopup").style.display = "none";
    document.getElementById("cookieOverlay").style.display = "none";
}

/* Al cargar la página, comprueba si ya se tomó una decisión */
window.onload = comprobarCookies;



/* Plantillas de mensaje por actividad */
const plantillas = {
    "Piscina / Aquagym": (nombre) =>
        `¡Hola! Soy ${nombre} y quería solicitar información sobre:\n\n- Horarios disponibles de piscina y aquagym\n- Precio de la mensualidad\n- Bonos disponibles\n- Requisitos para apuntarse\n\nUn saludo.`,
    "Gimnasio": (nombre) =>
        `¡Hola! Soy ${nombre} y quería solicitar información sobre:\n\n- Horarios del gimnasio\n- Precio de la mensualidad\n- Equipamiento disponible\n- Clases dirigidas incluidas\n\nUn saludo.`,
    "Boxeo": (nombre) =>
        `¡Hola! Soy ${nombre} y quería solicitar información sobre:\n\n- Horarios de las clases de boxeo\n- Precio de la mensualidad\n- Nivel requerido para comenzar\n- Material necesario\n\nUn saludo.`,
    "Muay Thai": (nombre) =>
        `¡Hola! Soy ${nombre} y quería solicitar información sobre:\n\n- Horarios de las clases de Muay Thai\n- Precio de la mensualidad\n- Nivel requerido para comenzar\n- Material necesario\n\nUn saludo.`,
    "Jiu-jitsu brasileño": (nombre) =>
        `¡Hola! Soy ${nombre} y quería solicitar información sobre:\n\n- Horarios de las clases de Jiu-jitsu brasileño\n- Precio de la mensualidad\n- Nivel requerido para comenzar\n- Material necesario\n\nUn saludo.`,
    "Fisioterapia": (nombre) =>
        `¡Hola! Soy ${nombre} y quería solicitar información sobre:\n\n- Servicios de fisioterapia disponibles\n- Precio por sesión\n- Cómo solicitar una cita\n- Si se trabaja con seguros médicos\n\nUn saludo.`,
    "Competiciones": (nombre) =>
        `¡Hola! Soy ${nombre} y quería solicitar información sobre:\n\n- Próximas competiciones disponibles\n- Requisitos para participar\n- Precio de inscripción\n- Categorías por edad o nivel\n\nUn saludo.`
};

/* Actualiza el textarea al cambiar actividad o nombre */
function actualizarPlantilla() {
    const nombre = document.getElementById("nombre").value.trim() || "mi nombre";
    const actividad = document.getElementById("actividad").value;
    const textarea = document.getElementById("mensaje");

    if (actividad && plantillas[actividad]) {
        textarea.value = plantillas[actividad](nombre);
    } else {
        textarea.value = "";
        textarea.placeholder = "Selecciona una actividad para generar el mensaje automáticamente...";
    }
}

/* Valida un campo individual y muestra u oculta su error */
function validarCampo(id, errorId, condicion) {
    const campo = document.getElementById(id);
    const error = document.getElementById(errorId);

    if (!condicion) {
        campo.classList.add("invalido");
        campo.classList.remove("valido");
        error.classList.add("visible");
        return false;
    } else {
        campo.classList.remove("invalido");
        campo.classList.add("valido");
        error.classList.remove("visible");
        return true;
    }
}

/* Validación en tiempo real al salir de cada campo */
document.addEventListener("DOMContentLoaded", function () {
    const nombre = document.getElementById("nombre");
    const email = document.getElementById("email");
    const actividad = document.getElementById("actividad");

    nombre.addEventListener("blur", () =>
        validarCampo("nombre", "error-nombre", nombre.value.trim().length >= 2));

    nombre.addEventListener("input", actualizarPlantilla);

    email.addEventListener("blur", () =>
        validarCampo("email", "error-email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())));

    actividad.addEventListener("change", () => {
        validarCampo("actividad", "error-actividad", actividad.value !== "");
        actualizarPlantilla();
    });
});

/* Envío del formulario */
function enviarFormulario() {
    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const actividad = document.getElementById("actividad").value;
    const mensaje = document.getElementById("mensaje").value.trim();

    const nombreValido = validarCampo("nombre", "error-nombre", nombre.length >= 2);
    const emailValido = validarCampo("email", "error-email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
    const actividadValida = validarCampo("actividad", "error-actividad", actividad !== "");

    if (!nombreValido || !emailValido || !actividadValida) return;

    const destinatario = "multigym@ejemplo.com";
    const asunto = encodeURIComponent(`Solicitud de información - ${actividad} - Multi GYM`);

    window.location.href = `mailto:${destinatario}?subject=${asunto}&body=${encodeURIComponent(mensaje)}`;
    function enviarFormulario() {
    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const actividad = document.getElementById("actividad").value;
    const mensaje = document.getElementById("mensaje").value.trim();

    const nombreValido = validarCampo("nombre", "error-nombre", nombre.length >= 2);
    const emailValido = validarCampo("email", "error-email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
    const actividadValida = validarCampo("actividad", "error-actividad", actividad !== "");
    const mensajeValido = validarCampo("mensaje", "error-mensaje", mensaje.length > 0);

    if (!nombreValido || !emailValido || !actividadValida || !mensajeValido) return;

    const destinatario = "multigym@ejemplo.com";
    const asunto = encodeURIComponent(`Solicitud de información - ${actividad} - Multi GYM`);

    window.location.href = `mailto:${destinatario}?subject=${asunto}&body=${encodeURIComponent(mensaje)}`;
}
}








/* =============================================
    MODO OSCURO — Lógica y persistencia
   ============================================= */

function aplicarModoOscuro(activar) {
    const btn = document.getElementById("btn-modo-oscuro");
    if (!btn) return;

    if (activar) {
        document.body.classList.add("modo-oscuro");
        btn.textContent = "☀️";
        btn.setAttribute("title", "Cambiar a modo claro");
    } else {
        document.body.classList.remove("modo-oscuro");
        btn.textContent = "🌙";
        btn.setAttribute("title", "Cambiar a modo oscuro");
    }
}

function toggleModoOscuro() {
    const btn = document.getElementById("btn-modo-oscuro");
    const estaOscuro = document.body.classList.contains("modo-oscuro");

    /* Animación de giro al pulsar */
    btn.classList.remove("girando");
    void btn.offsetWidth; /* fuerza reflow para reiniciar la animación */
    btn.classList.add("girando");
    btn.addEventListener("animationend", () => {
        btn.classList.remove("girando");
    }, { once: true });

    const nuevoEstado = !estaOscuro;
    aplicarModoOscuro(nuevoEstado);
    localStorage.setItem("modoOscuro", nuevoEstado ? "activado" : "desactivado");
}

/* Al cargar la página: recuperar preferencia guardada */
function iniciarModoOscuro() {
    const preferencia = localStorage.getItem("modoOscuro");
    aplicarModoOscuro(preferencia === "activado");
}

/* Integrar con window.onload existente */
const _onloadAnterior = window.onload;
window.onload = function () {
    if (_onloadAnterior) _onloadAnterior();
    iniciarModoOscuro();
};


/*ANIMACION PEZ*/
        const pez = document.getElementById("pez");
        const contenedor = document.getElementById("div2");

        let posicion = 0;
        let direccion = 1;
        const velocidad = 2;

        function moverPez() {
            const anchoPez = pez.offsetWidth;
            const anchoContenedor = contenedor.offsetWidth;

            posicion += velocidad * direccion;

            if (posicion >= anchoContenedor - anchoPez) {
                posicion = anchoContenedor - anchoPez;
                direccion = -1;
                pez.style.transform = "translateY(-50%) scaleX(-1)";
            }

            if (posicion <= 0) {
                posicion = 0;
                direccion = 1;
                pez.style.transform = "translateY(-50%) scaleX(1)";
            }

            pez.style.left = posicion + "px";
            requestAnimationFrame(moverPez);
        }

        moverPez();