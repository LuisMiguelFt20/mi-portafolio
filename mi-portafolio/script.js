js

/* ==================================
   DATOS DE LOS PROYECTOS
================================== */

const proyectos = [
    {
        titulo: "Sistema de Clínica Dental",
        tecnologia: "Base de Datos y Diseño de Sistemas",
        descripcion:
            "Proyecto orientado a gestionar pacientes, citas y pagos de una clínica dental."
    },

    {
        titulo: "Directorio de Estudiantes",
        tecnologia: "Flutter y API REST",
        descripcion:
            "Aplicación para consultar y registrar información de estudiantes."
    },

    {
        titulo: "Portafolio Personal",
        tecnologia: "HTML, CSS y JavaScript",
        descripcion:
            "Sitio web responsive desarrollado utilizando tecnologías web nativas."
    }
];


/* ==================================
   RENDERIZAR PROYECTOS
================================== */

function renderizarProyectos() {

    const contenedor =
        document.querySelector("#contenedor-proyectos");

    proyectos.forEach(function (proyecto) {

        const tarjeta =
            document.createElement("article");

        tarjeta.classList.add("card-proyecto");


        const titulo =
            document.createElement("h3");

        titulo.textContent =
            proyecto.titulo;


        const tecnologia =
            document.createElement("span");

        tecnologia.classList.add("tecnologias");

        tecnologia.textContent =
            proyecto.tecnologia;


        const descripcion =
            document.createElement("p");

        descripcion.textContent =
            proyecto.descripcion;


        tarjeta.appendChild(titulo);

        tarjeta.appendChild(tecnologia);

        tarjeta.appendChild(descripcion);


        contenedor.appendChild(tarjeta);

    });

}


/* ==================================
   SCROLL SUAVE
================================== */

function activarScrollSuave() {

    const enlaces =
        document.querySelectorAll(
            'a[href^="#"]'
        );


    enlaces.forEach(function (enlace) {

        enlace.addEventListener(
            "click",
            function (evento) {

                evento.preventDefault();

                const destino =
                    document.querySelector(
                        enlace.getAttribute("href")
                    );


                if (destino) {

                    destino.scrollIntoView({
                        behavior: "smooth"
                    });

                }

            }
        );

    });

}


/* ==================================
   MODO OSCURO
================================== */

function activarModoOscuro() {

    const boton =
        document.querySelector("#btn-tema");


    boton.addEventListener(
        "click",
        function () {

            document.body.classList.toggle(
                "dark-mode"
            );


            if (
                document.body.classList.contains(
                    "dark-mode"
                )
            ) {

                boton.textContent = "☀️";

            } else {

                boton.textContent = "🌙";

            }

        }
    );

}


/* ==================================
   VALIDACIÓN DEL FORMULARIO
================================== */

function activarFormulario() {

    const formulario =
        document.querySelector(
            "#form-contacto"
        );

    const mensajeResultado =
        document.querySelector(
            "#mensaje-formulario"
        );


    formulario.addEventListener(
        "submit",
        function (evento) {

            evento.preventDefault();


            const nombre =
                document.querySelector(
                    "#nombre"
                ).value.trim();

            const correo =
                document.querySelector(
                    "#correo"
                ).value.trim();

            const mensaje =
                document.querySelector(
                    "#mensaje"
                ).value.trim();


            if (
                nombre === "" ||
                correo === "" ||
                mensaje === ""
            ) {

                mensajeResultado.textContent =
                    "Por favor completa todos los campos.";

                return;

            }


            mensajeResultado.textContent =
                "Mensaje enviado correctamente.";


            formulario.reset();

        }
    );

}


/* ==================================
   INICIALIZACIÓN
================================== */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        renderizarProyectos();

        activarScrollSuave();

        activarModoOscuro();

        activarFormulario();

    }
);