(() => {
    "use strict";

    const taskManager = new TaskManager();

    const pagina = document.body.dataset.page || "inicio";

    const formulario = document.getElementById("form-Planificador");
    const contenedorTareas = document.getElementById("contenedor-tareas");
    const contenedorAlertas = document.getElementById("contenedor-alertas");
    const buscador = document.getElementById("buscarTarea");
    const filtro = document.getElementById("filtroTareas");

    const calendarState = {
        month: new Date(
            new Date().getFullYear(),
            new Date().getMonth(),
            1
        ),
        selected: obtenerFechaLocal()
    };

    //CALENDARIOS
    function obtenerFechaLocal(fecha = new Date()) {
        const year = fecha.getFullYear();
        const month = String(fecha.getMonth() + 1).padStart(2, "0");
        const day = String(fecha.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    function formatearFecha(fecha) {
        return new Date(`${fecha}T12:00:00`)
            .toLocaleDateString("es-CO", {
                day: "numeric",
                month: "short",
                year: "numeric"
            });
    }

    function crearElemento(tag, clase = "", texto = "") {
        const elemento = document.createElement(tag);

        elemento.className = clase;
        elemento.textContent = texto;

        return elemento;
    }

    function ordenarTareas(tareas) {
        const prioridades = {
            Urgente: 1,
            Importante: 2,
            Delegar: 3,
            Secundario: 4
        };

        return [...tareas].sort((a, b) => {
            // Primero mostrar las tareas pendientes
            const estadoA = Number(a.status === "Completada");
            const estadoB = Number(b.status === "Completada");

            if (estadoA !== estadoB) {
                return estadoA - estadoB;
            }

            // Después ordenar por fecha
            const diferenciaFecha = a.entrega.localeCompare(b.entrega);

            if (diferenciaFecha !== 0) {
                return diferenciaFecha;
            }

            return prioridades[a.priority] - prioridades[b.priority];
        });
    }

    function estaVencida(tarea) {
        return tarea.status !== "Completada" &&
            tarea.entrega < obtenerFechaLocal();
    }

    // ALERTAS

    function mostrarAlerta(mensaje, tipo = "success", destino = contenedorAlertas) {
        if (!destino) return;

        destino.replaceChildren();

        const alerta = crearElemento(
            "div",
            `alert alert-${tipo} alert-dismissible fade show`
        );

        alerta.setAttribute("role", "alert");

        const texto = crearElemento("span", "", mensaje);

        const boton = crearElemento("button", "btn-close");
        boton.type = "button";
        boton.setAttribute("data-bs-dismiss", "alert");
        boton.setAttribute("aria-label", "Cerrar alerta");

        alerta.append(texto, boton);
        destino.appendChild(alerta);
    }

    // FORMULARIO
    function limpiarFormulario() {
        formulario.reset();

        document.getElementById("taskId").value = "";

        document.getElementById("offcanvasNuevaTareaLabel")
            .textContent = "Nueva tarea";

        document.getElementById("alertas-formulario")
            .replaceChildren();

        document.getElementById("btnGuardarTarea")
            .textContent = "Guardar tarea";

        document.getElementById("inputFecha").value =
            pagina == "calendario"

            ? calendarState.selected
            :obtenerFechaLocal();
    }

    async function capturarTarea(evento) {

        evento.preventDefault();

        const id = document.getElementById("taskId").value;
        const botonGuardar = document.getElementById("btnGuardarTarea");

        const datos = {
            nameProjects: document.getElementById("inputProyecto")
                .value.trim(),

            nameTask: document.getElementById("inputTarea")
                .value.trim(),

            description: document.getElementById("textareaDescripcion")
                .value.trim(),

            priority: document.getElementById("selectPrioridad").value,

            entrega: document.getElementById("inputFecha").value
        };

        botonGuardar.disabled = true;

        try {

            if (id) {

                await taskManager.updateTask(
                    Number(id),
                    datos
                );

            } else {

                await taskManager.addTask(
                    datos.nameProjects,
                    datos.nameTask,
                    datos.description,
                    datos.priority,
                    datos.entrega
                );
            }

        } catch (error) {

            mostrarAlerta(
                error.message,
                "danger",
                document.getElementById("alertas-formulario")
            );

            return;

        } finally {

            botonGuardar.disabled = false;
        }

        const offcanvas = bootstrap.Offcanvas.getOrCreateInstance(
            document.getElementById("offcanvasNuevaTarea")
        );

        offcanvas.hide();

        limpiarFormulario();
        renderizarPagina();

        mostrarAlerta(
            id
                ? "Tarea actualizada correctamente."
                : "Tarea agregada correctamente."
        );
    }

    function editarTarea(id) {
        const tarea = taskManager.findTask(id);

        if (!tarea) return;

        limpiarFormulario();

        document.getElementById("taskId").value = tarea.id;
        document.getElementById("inputProyecto").value = tarea.nameProjects;
        document.getElementById("inputTarea").value = tarea.nameTask;

        document.getElementById("textareaDescripcion").value =
            tarea.description;

        document.getElementById("selectPrioridad").value = tarea.priority;
        document.getElementById("inputFecha").value = tarea.entrega;

        document.getElementById("offcanvasNuevaTareaLabel")
            .textContent = "Editar tarea";

        document.getElementById("btnGuardarTarea")
            .textContent = "Actualizar tarea";

        bootstrap.Offcanvas.getOrCreateInstance(
            document.getElementById("offcanvasNuevaTarea")
        ).show();
    }

async function eliminarTarea(id) {
    const tarea = taskManager.findTask(id);
    if (!tarea) return;
    const confirmar = window.confirm(
        `¿Deseas eliminar la tarea "${tarea.nameTask}"?`
    );
    if (!confirmar) return;
    await taskManager.deleteTask(id);
    renderizarPagina();
    mostrarAlerta(
        "Tarea eliminada correctamente."
    );
}

async function cambiarEstadoTarea(id) {

    const tarea = await taskManager.toggleTask(id);
    renderizarPagina();
    mostrarAlerta(
        tarea.status === "Completada"
            ? "Tarea completada."
            : "Tarea marcada como pendiente."
    );
}

    // TARJETAS DE TAREAS

    function crearTarjeta(tarea) {
        const completada = tarea.status === "Completada";

        const colores = {
            Urgente: "badge-durazno",
            Importante: "badge-crema",
            Delegar: "badge-menta",
            Secundario: "badge-lavanda"
        };

        const columna = document.createElement("div");

        columna.className = "col-12 col-md-6 col-xl-4";
        columna.dataset.taskId = tarea.id;

        // HTML estático: los datos del usuario se agregan después
        columna.innerHTML = `
            <article class="card h-100 shadow-sm tarjeta-tarea">
                <div class="card-body d-flex flex-column">

                    <div class="d-flex justify-content-between gap-2">
                        <h5 class="card-title fw-bold task-title"></h5>

                        <span class="badge task-priority align-self-start">
                        </span>
                    </div>

                    <p class="text-secondary small mb-1">
                        <i class="bi bi-folder me-1"></i>
                        <span class="task-project"></span>
                    </p>

                    <p class="card-text task-description"></p>

                    <div class="task-date small">
                        <i class="bi bi-calendar3 me-1"></i>
                        <span class="task-date-value"></span>
                    </div>

                    <span class="task-overdue text-danger small"></span>

                    <div class="task-card-footer border-top pt-3 mt-auto">

                        <label class="form-check form-switch mb-0">
                            <input
                                class="form-check-input"
                                type="checkbox"
                                role="switch"
                                data-action="toggle"
                            >
                            <span class="form-check-label task-status"></span>
                        </label>

                        <div class="d-flex gap-1">

                            <button
                                type="button"
                                class="btn btn-sm btn-outline-secondary"
                                data-action="edit"
                                aria-label="Editar tarea"
                                title="Editar tarea"
                            >
                                <i class="bi bi-pencil"></i>
                            </button>

                            <button
                                type="button"
                                class="btn btn-sm btn-outline-danger"
                                data-action="delete"
                                aria-label="Eliminar tarea"
                                title="Eliminar tarea"
                            >
                                <i class="bi bi-trash"></i>
                            </button>

                        </div>

                    </div>
                </div>
            </article>
        `;

        const titulo = columna.querySelector(".task-title");
        titulo.textContent = tarea.nameTask;

        if (completada) {
            titulo.classList.add(
                "text-decoration-line-through",
                "text-muted"
            );
        }

        const prioridad = columna.querySelector(".task-priority");

        prioridad.textContent = completada
            ? "Completada"
            : tarea.priority;

        prioridad.classList.add(
            completada
                ? "badge-menta"
                : colores[tarea.priority] || "badge-lavanda"
        );

        columna.querySelector(".task-project").textContent =
            tarea.nameProjects;

        columna.querySelector(".task-description").textContent =
            tarea.description;

        columna.querySelector(".task-date-value").textContent =
            formatearFecha(tarea.entrega);

        columna.querySelector(".task-status").textContent =
            completada ? "Finalizada" : "Pendiente";

        columna.querySelector('[data-action="toggle"]').checked =
            completada;

        if (estaVencida(tarea)) {
            columna.querySelector(".task-overdue").textContent =
                "Tarea vencida";

            columna.querySelector(".tarjeta-tarea")
                .classList.add("tarea-vencida");
        }

        return columna;
    }

    function mostrarTareas(tareas, contenedor = contenedorTareas) {
        if (!contenedor) return;

        contenedor.replaceChildren();

        if (tareas.length === 0) {
            const vacio = crearElemento(
                "div",
                "col-12 text-center py-4 text-muted"
            );

            const icono = crearElemento(
                "i",
                "bi bi-journal-check fs-1"
            );

            const mensaje = crearElemento(
                "p",
                "mt-2",
                "No hay tareas para mostrar."
            );

            vacio.append(icono, mensaje);
            contenedor.appendChild(vacio);

            return;
        }

        ordenarTareas(tareas).forEach(tarea => {
            contenedor.appendChild(crearTarjeta(tarea));
        });
    }

    // ESTADÍSTICAS

    function actualizarEstadisticas(tareas) {
        const total = tareas.length;

        const completadas = tareas.filter(
            tarea => tarea.status === "Completada"
        ).length;

        const pendientes = total - completadas;

        const vencidas = tareas.filter(estaVencida).length;

        const progreso = total === 0
            ? 0
            : Math.round(completadas / total * 100);

        const valores = {
            totalTareas: total,
            tareasPendientes: pendientes,
            tareasCompletadas: completadas,
            tareasVencidas: vencidas,
            porcentajeProgreso: `${progreso}%`
        };

        Object.entries(valores).forEach(([id, valor]) => {
            const elemento = document.getElementById(id);

            if (elemento) {
                elemento.textContent = valor;
            }
        });

        const barra = document.getElementById("barraProgreso");

        if (barra) {
            barra.style.width = `${progreso}%`;
            barra.parentElement.setAttribute("aria-valuenow", progreso);
        }
    }

    // INICIO: BUSCADOR Y FILTROS
    function obtenerTareasFiltradas(tareas) {
        const texto = buscador?.value.trim().toLowerCase() || "";
        const opcion = filtro?.value || "todas";

        return tareas.filter(tarea => {
            const coincide = [
                tarea.nameTask,
                tarea.nameProjects,
                tarea.description
            ].some(valor => valor.toLowerCase().includes(texto));

            if (!coincide) return false;

            switch (opcion) {
                case "pendientes":
                    return tarea.status !== "Completada";

                case "completadas":
                    return tarea.status === "Completada";

                case "importantes":
                    return ["Urgente", "Importante"]
                        .includes(tarea.priority);

                case "vencidas":
                    return estaVencida(tarea);

                case "matriz":
                    return tarea.status !== "Completada";

                default:
                    return true;
            }
        });
    }

    // AGRUPACIONES DE TAREAS
    function crearGrupo(titulo, tareas, contenedor) {
        const seccion = crearElemento("section", "task-group col-12");

        const encabezado = crearElemento("h3", "group-title", titulo);

        const contador = crearElemento(
            "span",
            "badge badge-lavanda",
            String(tareas.length)
        );

        encabezado.append(" ", contador);

        const lista = crearElemento("div", "row g-3");

        seccion.append(encabezado, lista);

        contenedor.appendChild(seccion);

        mostrarTareas(tareas, lista);

        return seccion;
    }

    // MATRIZ DE EISENHOWER

    function mostrarMatriz(tareas) {
        contenedorTareas.replaceChildren();

        const cuadrantes = [
            {
                prioridad: "Urgente",
                titulo: "Hacer — Urgente e importante",
                clase: "cuadrante-urgente"
            },
            {
                prioridad: "Importante",
                titulo: "Planificar — Importante, no urgente",
                clase: "cuadrante-importante"
            },
            {
                prioridad: "Delegar",
                titulo: "Delegar — Urgente, no importante",
                clase: "cuadrante-delegar"
            },
            {
                prioridad: "Secundario",
                titulo: "Eliminar — Ni urgente ni importante",
                clase: "cuadrante-secundario"
            }
        ];

        cuadrantes.forEach(cuadrante => {
            const columna = crearElemento("div", "col-12 col-xl-6");

            const panel = crearElemento(
                "section",
                `matrix-panel ${cuadrante.clase}`
            );

            const titulo = crearElemento(
                "h3",
                "group-title",
                cuadrante.titulo
            );

            const lista = crearElemento("div", "row g-3");

            const filtradas = tareas.filter(
                tarea => tarea.priority === cuadrante.prioridad
            );

            panel.append(titulo, lista);
            columna.appendChild(panel);

            contenedorTareas.appendChild(columna);

            mostrarTareas(filtradas, lista);
        });
    }

    // MI DÍA

    function mostrarMiDia(tareas) {
        const hoy = obtenerFechaLocal();

        const tareasHoy = tareas.filter(
            tarea => tarea.entrega === hoy
        );

        const pendientesHoy = tareasHoy.filter(
            tarea => tarea.status !== "Completada"
        );

        const completadasHoy = tareasHoy.filter(
            tarea => tarea.status === "Completada"
        );

        const vencidas = tareas.filter(estaVencida);

        const fecha = document.getElementById("fechahoy");

        if (fecha) {
            fecha.textContent = new Date().toLocaleDateString(
                "es-CO",
                {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric"
                }
            );
        }

        actualizarEstadisticas(tareasHoy);

        contenedorTareas.replaceChildren();

        crearGrupo("Pendientes de hoy", pendientesHoy, contenedorTareas);
        crearGrupo("Tareas vencidas", vencidas, contenedorTareas);
        crearGrupo("Completadas de hoy", completadasHoy, contenedorTareas);
    }

    // PROYECTOS

    function mostrarProyectos(tareas) {
        contenedorTareas.replaceChildren();

        if (tareas.length === 0) {
            mostrarTareas([]);
            return;
        }

        const proyectos = new Map();

        tareas.forEach(tarea => {
            const nombre = tarea.nameProjects;

            if (!proyectos.has(nombre)) {
                proyectos.set(nombre, []);
            }

            proyectos.get(nombre).push(tarea);
        });

        proyectos.forEach((lista, nombre) => {
            const completadas = lista.filter(
                tarea => tarea.status === "Completada"
            ).length;

            const progreso = Math.round(
                completadas / lista.length * 100
            );

            const grupo = crearGrupo(
                nombre,
                lista,
                contenedorTareas
            );

            const resumen = crearElemento(
                "p",
                "small text-secondary",
                `${completadas} de ${lista.length} tareas completadas · ${progreso}%`
            );

            const barra = crearElemento("div", "progress mb-3");

            barra.setAttribute("role", "progressbar");
            barra.setAttribute("aria-label", `Progreso de ${nombre}`);
            barra.setAttribute("aria-valuemin", "0");
            barra.setAttribute("aria-valuemax", "100");
            barra.setAttribute("aria-valuenow", progreso);

            const relleno = crearElemento(
                "div",
                "progress-bar progress-personalizado"
            );

            relleno.style.width = `${progreso}%`;

            barra.appendChild(relleno);

            grupo.insertBefore(resumen, grupo.children[1]);
            grupo.insertBefore(barra, grupo.children[2]);
        });
    }

    // RECORDATORIOS

    function mostrarRecordatorios(tareas) {
        const hoy = obtenerFechaLocal();

        const limite = new Date();
        limite.setDate(limite.getDate() + 7);

        const fechaLimite = obtenerFechaLocal(limite);

        const pendientes = tareas.filter(
            tarea => tarea.status !== "Completada"
        );

        const vencidas = pendientes.filter(estaVencida);

        const hoyTareas = pendientes.filter(
            tarea => tarea.entrega === hoy
        );

        const proximas = pendientes.filter(
            tarea => tarea.entrega > hoy &&
                tarea.entrega <= fechaLimite
        );

        contenedorTareas.replaceChildren();

        crearGrupo("Tareas vencidas", vencidas, contenedorTareas);
        crearGrupo("Entregas de hoy", hoyTareas, contenedorTareas);
        crearGrupo("Próximos 7 días", proximas, contenedorTareas);
    }

    // RENDERIZAR SEGÚN LA PÁGINA

    function renderizarPagina() {
        if (!contenedorTareas) return;

        const tareas = taskManager.getTasks();

        switch (pagina) {
            case "midia":
                mostrarMiDia(tareas);
                break;

            case "proyectos":
                mostrarProyectos(tareas);
                break;

            case "recordatorio":
                mostrarRecordatorios(tareas);
                break;

            case "calendario":
                if (typeof renderCalendario === "function") {
                    renderCalendario(
                        contenedorTareas,
                        tareas,
                        calendarState,
                        crearTarjeta,
                        obtenerFechaLocal
                    );
                } else {
                    mostrarTareas(tareas);
                }
                break;

            default:
                actualizarEstadisticas(tareas);

                const filtradas = obtenerTareasFiltradas(tareas);

                if (filtro?.value === "matriz") {
                    mostrarMatriz(filtradas);
                } else {
                    mostrarTareas(filtradas);
                }
        }
    }

    // EVENTOS

function registrarEventos() {

    formulario.addEventListener(
        "submit",
        capturarTarea
    );
    document.querySelectorAll("[data-new-task]")
        .forEach(boton => {
            boton.addEventListener(
                "click",
                limpiarFormulario
            );
        });

    buscador?.addEventListener(
        "input",
        renderizarPagina
    );

    filtro?.addEventListener(
        "change",
        renderizarPagina
    );

    contenedorTareas.addEventListener(
        "click",
        async evento => {
            const boton = evento.target.closest(
                "button[data-action]"
            );
            if (!boton) return;
            const tarjeta = boton.closest(
                "[data-task-id]"
            );
            if (!tarjeta) return;
            const id = Number(
                tarjeta.dataset.taskId
            );
            boton.disabled = true;
            try {
                if (boton.dataset.action === "edit") {
                    editarTarea(id);
                }
                if (boton.dataset.action === "delete") {
                    await eliminarTarea(id);
                }

            } catch (error) {
                mostrarAlerta(
                    error.message,
                    "danger"
                );
            } finally {
                boton.disabled = false;
            }
        }
    );
    contenedorTareas.addEventListener(
        "change",
        async evento => {
            const input = evento.target.closest(
                '[data-action="toggle"]'
            );
            if (!input) return;
            const tarjeta = input.closest(
                "[data-task-id]"
            );

            if (!tarjeta) return;
            input.disabled = true;

            try {
                await cambiarEstadoTarea(
                    Number(tarjeta.dataset.taskId)
                );

            } catch (error) {
                renderizarPagina();
                mostrarAlerta(
                    error.message,
                    "danger"
                );
            } finally {
                input.disabled = false;
            }
        }
    );
}

    // INICIALIZAR APLICACIÓN

    async function inicializarAplicacion() {
    if (!formulario || !contenedorTareas) {
        console.error(
            "Faltan componentes para inicializar la página."
        );
        return;
    }

    const botonesNuevaTarea = document.querySelectorAll(
        "[data-new-task]"
    );

    botonesNuevaTarea.forEach(boton => {
        boton.disabled = true;
    });

    contenedorTareas.textContent = "Cargando tareas...";
    try {
        await taskManager.load();
        registrarEventos();
        limpiarFormulario();
        renderizarPagina();
        botonesNuevaTarea.forEach(boton => {
            boton.disabled = false;
        });

    } catch (error) {
        console.error(error);
        contenedorTareas.textContent =
            "No fue posible cargar las tareas.";
        mostrarAlerta(
            error.message +
            " Cuando el servidor esté disponible, recarga la página.",
            "danger"
        );
    }
}

    inicializarAplicacion();

})();