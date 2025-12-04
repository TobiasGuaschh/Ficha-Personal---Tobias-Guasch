document.addEventListener("DOMContentLoaded", function () {
    var boton = document.getElementById("theme-toggle");
    if (boton) {
        var guardado = localStorage.getItem("modoOscuro");
        if (guardado === "si") {
        document.body.classList.add("modo-oscuro");
        boton.textContent = "☀️";
        }

        boton.addEventListener("click", function () {
        var oscuro = document.body.classList.toggle("modo-oscuro");
        boton.textContent = oscuro ? "☀️" : "🌙";
        localStorage.setItem("modoOscuro", oscuro ? "si" : "no");
        });
    }

    var form = document.getElementById("form-contacto");
    if (!form) return;

    var nombre = document.getElementById("nombre");
    var edad = document.getElementById("edad");
    var email = document.getElementById("email");
    var comentario = document.getElementById("comentario");

    var errNombre = document.getElementById("err-nombre");
    var errEdad = document.getElementById("err-edad");
    var errEmail = document.getElementById("err-email");
    var errComentario = document.getElementById("err-comentario");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        limpiarErrores();
        var error = false;

        if (nombre.value.trim() === "") {
            errNombre.textContent = "Completá este campo.";
            error = true;
        }

        if (edad.value.trim() === "") {
            errEdad.textContent = "Completá este campo.";
        error = true;
        }

        if (email.value.trim() === "") {
            errEmail.textContent = "Completá este campo.";
            error = true;
        } else if (!email.value.includes("@")) {
            errEmail.textContent = "El email debe tener '@'.";
            error = true;
        }

        if (comentario.value.trim() === "") {
            errComentario.textContent = "Completá este campo.";
            error = true;
        }

        if (!error) {
            alert("Mensaje enviado exitosamente.");
            form.reset();
            limpiarErrores();
        }
    });

    form.addEventListener("reset", function () {
        setTimeout(limpiarErrores, 0);
    });

    function limpiarErrores() {
        errNombre.textContent = "";
        errEdad.textContent = "";
        errEmail.textContent = "";
        errComentario.textContent = "";
    }
});

