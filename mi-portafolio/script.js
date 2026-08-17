/* ==================================
   DATOS DE LOS PROYECTOS
================================== */

const proyectos = [
    {
        titulo: "Plataforma Web para Clínica Dental",
        tecnologia: "Desarrollo Web",
        descripcion:
            "Plataforma web para una clínica dental que permite reservar y gestionar citas de manera sencilla.",
        imagen: "assets/clinica-dental.png"
    },

    {
        titulo: "Recordatorio de Medicamentos",
        tecnologia: "Aplicación Móvil",
        descripcion:
            "Aplicación orientada a personas mayores que permite configurar alarmas para recordar el horario de sus medicamentos.",
        imagen: "assets/recordatorio-medicina.png"
    },

    {
        titulo: "Tienda Virtual de Productos Artesanales",
        tecnologia: "Desarrollo Web",
        descripcion:
            "Tienda virtual donde los usuarios pueden visualizar productos artesanales, consultar sus características y realizar compras.",
        imagen: "assets/tienda-artesanal.png"
    }
];


/* ==================================
   RENDERIZAR PROYECTOS
================================== */

function renderizarProyectos() {

    const contenedor =
        document.querySelector("#contenedor-proyectos");

    proyectos.forEach(function (proyecto) {

        // Crear tarjeta del proyecto
        const tarjeta =
            document.createElement("article");

        tarjeta.classList.add("card-proyecto");


        // Crear imagen
        const imagen =
            document.createElement("img");

        imagen.src = proyecto.imagen;
        imagen.alt = proyecto.titulo;
        imagen.classList.add("imagen-proyecto");


        // Crear título
        const titulo =
            document.createElement("h3");

        titulo.textContent =
            proyecto.titulo;


        // Crear tecnología
        const tecnologia =
            document.createElement("span");

        tecnologia.classList.add("tecnologias");

        tecnologia.textContent =
            proyecto.tecnologia;


        // Crear descripción
        const descripcion =
            document.createElement("p");

        descripcion.textContent =
            proyecto.descripcion;


        // Agregar elementos a la tarjeta
        tarjeta.appendChild(imagen);
        tarjeta.appendChild(titulo);
        tarjeta.appendChild(tecnologia);
        tarjeta.appendChild(descripcion);


        // Agregar tarjeta al contenedor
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