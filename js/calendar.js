function renderCalendario(
    contenedor,
    tareas,
    estado,
    crearTarjeta,
    obtenerFechaLocal
) {
    contenedor.replaceChildren();

    // Información del mes visible
    const year = estado.month.getFullYear();
    const month = estado.month.getMonth();

    const primerDia = new Date(year, month, 1);
    const ultimoDia = new Date(year, month + 1, 0);

    // Cambiar el inicio de semana de domingo a lunes
    const diasAnteriores = (primerDia.getDay() + 6) % 7;

    const totalCeldas = Math.ceil(
        (diasAnteriores + ultimoDia.getDate()) / 7
    ) * 7;

    const hoy = obtenerFechaLocal();

    // Crear estructura principal del calendario
    const columna = document.createElement("div");
    columna.className = "col-12";

    columna.innerHTML = `
        <section class="calendario-contenedor">

            <div class="calendar-toolbar">

                <div class="d-flex align-items-center gap-2">
                    <button
                        type="button"
                        class="btn calendar-button"
                        data-calendar="prev"
                        aria-label="Mes anterior"
                    >
                        <i class="bi bi-chevron-left"></i>
                    </button>

                    <h3 class="calendar-title" id="mes-actual"></h3>

                    <button
                        type="button"
                        class="btn calendar-button"
                        data-calendar="next"
                        aria-label="Mes siguiente"
                    >
                        <i class="bi bi-chevron-right"></i>
                    </button>
                </div>

                <button
                    type="button"
                    class="btn btn-filtro"
                    data-calendar="today"
                >
                    Hoy
                </button>

            </div>

            <div class="calendario-grid"></div>

            <div class="calendar-legend">
                <span>
                    <i class="punto-leyenda punto-hoy"></i>
                    Hoy
                </span>

                <span>
                    <i class="punto-leyenda punto-pendiente"></i>
                    Pendientes
                </span>

                <span>
                    <i class="punto-leyenda punto-completada"></i>
                    Completadas
                </span>
            </div>

        </section>

        <section class="calendar-task-list">

            <h3 class="group-title selected-date"></h3>

            <div class="row g-3 selected-tasks"></div>

        </section>
    `;

    contenedor.appendChild(columna);

    // Mostrar el nombre del mes
    columna.querySelector("#mes-actual").textContent =
        estado.month.toLocaleDateString("es-CO", {
            month: "long",
            year: "numeric"
        });

    const grid = columna.querySelector(".calendario-grid");

    // Encabezados de la semana
    const diasSemana = [
        "Lun",
        "Mar",
        "Mié",
        "Jue",
        "Vie",
        "Sáb",
        "Dom"
    ];

    diasSemana.forEach(dia => {
        const elemento = document.createElement("div");

        elemento.className = "dia-semana";
        elemento.textContent = dia;

        grid.appendChild(elemento);
    });

    // Generar las celdas de cada día
    for (let i = 0; i < totalCeldas; i++) {
        const fecha = new Date(
            year,
            month,
            i - diasAnteriores + 1
        );

        const fechaISO = obtenerFechaLocal(fecha);

        const tareasDia = tareas.filter(
            tarea => tarea.entrega === fechaISO
        );

        const pendientes = tareasDia.filter(
            tarea => tarea.status !== "Completada"
        ).length;

        const completadas = tareasDia.length - pendientes;

        const celda = document.createElement("button");

        celda.type = "button";
        celda.className = "celda-dia";
        celda.dataset.fecha = fechaISO;

        celda.setAttribute(
            "aria-pressed",
            String(fechaISO === estado.selected)
        );

        celda.setAttribute(
            "aria-label",
            `${fecha.toLocaleDateString("es-CO", {
                dateStyle: "full"
            })}. ${pendientes} pendientes y ${completadas} completadas.`
        );

        // Resaltar los días de otros meses
        if (fecha.getMonth() !== month) {
            celda.classList.add("otro-mes");
        }

        // Resaltar el día actual
        if (fechaISO === hoy) {
            celda.classList.add("dia-actual");
            celda.setAttribute("aria-current", "date");
        }

        // Resaltar la fecha seleccionada
        if (fechaISO === estado.selected) {
            celda.classList.add("dia-seleccionado");
        }

        const numero = document.createElement("span");

        numero.className = "numero-dia";
        numero.textContent = fecha.getDate();

        celda.appendChild(numero);

        if (pendientes > 0) {
            const indicador = document.createElement("span");

            indicador.className = "evento-pill evento-pendiente";

            indicador.textContent = `${pendientes} pend.`;

            celda.appendChild(indicador);
        }

        if (completadas > 0) {
            const indicador = document.createElement("span");

            indicador.className = "evento-pill evento-completado";

            indicador.textContent = `${completadas} comp.`;

            celda.appendChild(indicador);
        }

        // Seleccionar una fecha
        celda.addEventListener("click", () => {
            estado.selected = fechaISO;

            if (fecha.getMonth() !== month) {
                estado.month = new Date(
                    fecha.getFullYear(),
                    fecha.getMonth(),
                    1
                );
            }

            renderCalendario(
                contenedor,
                tareas,
                estado,
                crearTarjeta,
                obtenerFechaLocal
            );

            // Recuperar el foco después del renderizado
            contenedor.querySelector(
                `[data-fecha="${fechaISO}"]`
            )?.focus();
        });

        grid.appendChild(celda);
    }

    // Mostrar tareas de la fecha seleccionada
    const tituloSeleccion = columna.querySelector(".selected-date");
    const listaSeleccion = columna.querySelector(".selected-tasks");

    const fechaSeleccionada = new Date(
        `${estado.selected}T12:00:00`
    );

    tituloSeleccion.textContent =
        fechaSeleccionada.toLocaleDateString("es-CO", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    const tareasSeleccionadas = tareas.filter(
        tarea => tarea.entrega === estado.selected
    );

    if (tareasSeleccionadas.length === 0) {
        const mensaje = document.createElement("p");

        mensaje.className = "text-center text-muted py-4";
        mensaje.textContent = "No tienes tareas para esta fecha.";

        listaSeleccion.appendChild(mensaje);
    } else {
        tareasSeleccionadas.forEach(tarea => {
            listaSeleccion.appendChild(crearTarjeta(tarea));
        });
    }

    // Navegación entre meses
    columna.querySelectorAll("[data-calendar]").forEach(boton => {
        boton.addEventListener("click", () => {
            const accion = boton.dataset.calendar;

            if (accion === "today") {
                const fecha = new Date();

                estado.month = new Date(
                    fecha.getFullYear(),
                    fecha.getMonth(),
                    1
                );

                estado.selected = obtenerFechaLocal(fecha);

            } else {
                const desplazamiento = accion === "next" ? 1 : -1;

                estado.month = new Date(
                    year,
                    month + desplazamiento,
                    1
                );

                estado.selected = obtenerFechaLocal(estado.month);
            }

            renderCalendario(
                contenedor,
                tareas,
                estado,
                crearTarjeta,
                obtenerFechaLocal
            );

            contenedor.querySelector(
                `[data-calendar="${accion}"]`
            )?.focus();
        });
    });
}