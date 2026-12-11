// Identificar la página actual
const paginaActual = document.body.dataset.page || "inicio";

// Obtener la ruta raíz a partir de la ubicación de nav.js
const rutaBase = new URL("../", document.currentScript.src);

// Opciones de navegación
const enlaces = [
    {
        id: "inicio",
        nombre: "Inicio",
        ruta: "index.html",
        icono: "bi-house"
    },
    {
        id: "midia",
        nombre: "Mi día",
        ruta: "html/midia.html",
        icono: "bi-brightness-high"
    },
    {
        id: "calendario",
        nombre: "Calendario",
        ruta: "html/calendario.html",
        icono: "bi-calendar-check"
    },
    {
        id: "proyectos",
        nombre: "Proyectos",
        ruta: "html/proyectos.html",
        icono: "bi-folder"
    },
    {
        id: "recordatorio",
        nombre: "Recordatorios",
        ruta: "html/recordatorio.html",
        icono: "bi-bell"
    }
];

// Generar los enlaces y marcar la página activa
function generarEnlaces() {
    return enlaces.map(enlace => `
        <li class="nav-item">
            <a
                class="nav-link ${paginaActual === enlace.id ? "active" : ""}"
                href="${new URL(enlace.ruta, rutaBase).href}"
                ${paginaActual === enlace.id ? 'aria-current="page"' : ""}
            >
                <i class="bi ${enlace.icono}" aria-hidden="true"></i>
                <span>${enlace.nombre}</span>
            </a>
        </li>
    `).join("");
}

// Encabezado
const headerHTML = `
    <div class="container-fluid px-3 px-lg-4">
        <div class="header-content">
            <div class="brand">
                <span class="brand-icon">
                    <i class="bi bi-check2-square"></i>
                </span>

                <div>
                    <h1 class="titulo-header">
                        Planificador de Tareas
                    </h1>

                    <p class="brand-description">
                        Organiza tus ideas, alcanza tus metas.
                    </p>
                </div>
            </div>

            <span class="header-decoration d-none d-sm-flex">
                <i class="bi bi-stars"></i>
                Un día a la vez
            </span>
        </div>
    </div>
`;

// Mensaje inferior de navegación
const sidebarFooter = `
    <div class="sidebar-footer">
        <i class="bi bi-flower1"></i>
        <p>Pequeños pasos, grandes logros.</p>
    </div>
`;

// Navegación de escritorio
const navHTML = `
    <div class="sidebar-desktop">

        <div class="sidebar-heading">
            <span class="sidebar-label">
                ESPACIO PERSONAL
            </span>
        </div>

        <nav aria-label="Navegación principal">
            <ul class="nav nav-pills flex-column nav-custom">
                ${generarEnlaces()}
            </ul>
        </nav>

        ${sidebarFooter}

    </div>
`;

// Navegación para móviles y tablets
const mobileNavHTML = `
    <button
        class="floating-nav-button d-lg-none"
        type="button"
        data-bs-toggle="offcanvas"
        data-bs-target="#offcanvasMenu"
        aria-controls="offcanvasMenu"
        aria-label="Abrir menú de navegación"
    >
        <i class="bi bi-grid-fill"></i>
    </button>

    <div
        class="offcanvas offcanvas-start mobile-sidebar"
        tabindex="-1"
        id="offcanvasMenu"
        aria-labelledby="offcanvasMenuLabel"
    >

        <div class="offcanvas-header mobile-sidebar-header">
            <div>
                <span class="sidebar-label">
                    PLANIFICADOR
                </span>

                <h2
                    class="mobile-sidebar-title"
                    id="offcanvasMenuLabel"
                >
                    Mi espacio
                </h2>
            </div>

            <button
                type="button"
                class="btn-close"
                data-bs-dismiss="offcanvas"
                aria-label="Cerrar menú"
            ></button>
        </div>

        <div class="offcanvas-body mobile-sidebar-body">
            <nav aria-label="Navegación móvil">
                <ul class="nav nav-pills flex-column nav-custom">
                    ${generarEnlaces()}
                </ul>
            </nav>

            ${sidebarFooter}
        </div>

    </div>
`;

// Formulario reutilizable para crear y editar tareas
const modalNuevaTarea = `
    <div class="offcanvas-header task-offcanvas-header">

        <div>
            <span class="section-eyebrow">
                ORGANIZA TUS ACTIVIDADES
            </span>

            <h3
                class="offcanvas-title"
                id="offcanvasNuevaTareaLabel"
            >
                Nueva tarea
            </h3>
        </div>

        <button
            type="button"
            class="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Cerrar"
        ></button>

    </div>

    <div class="offcanvas-body py-4">

        <form class="container task-form" id="form-Planificador">

            <input type="hidden" id="taskId">

            <div class="row g-3">

                <div class="col-12 col-md-6">
                    <label for="inputProyecto" class="form-label">
                        Nombre del proyecto
                    </label>

                    <div class="input-group">
                        <span class="input-group-text">
                            <i class="bi bi-folder"></i>
                        </span>

                        <input
                            type="text"
                            class="form-control"
                            id="inputProyecto"
                            maxlength="120"
                            placeholder="Ej. Rediseño Web"
                            required
                        >
                    </div>
                </div>

                <div class="col-12 col-md-6">
                    <label for="inputTarea" class="form-label">
                        Nombre de la tarea
                    </label>

                    <div class="input-group">
                        <span class="input-group-text">
                            <i class="bi bi-check2-square"></i>
                        </span>

                        <input
                            type="text"
                            class="form-control"
                            id="inputTarea"
                            maxlength="150"
                            placeholder="Ej. Diseñar interfaz"
                            required
                        >
                    </div>
                </div>

                <div class="col-12">
                    <label for="textareaDescripcion" class="form-label">
                        Descripción
                    </label>

                    <textarea
                        class="form-control"
                        id="textareaDescripcion"
                        rows="3"
                        maxlength = "2000"
                        placeholder="Describe los detalles..."
                        required
                    ></textarea>
                </div>

                <div class="col-12 col-md-6">
                    <label for="selectPrioridad" class="form-label">
                        Prioridad
                    </label>

                    <select
                        class="form-select"
                        id="selectPrioridad"
                        required
                    >
                        <option value="" selected disabled>
                            Selecciona una prioridad
                        </option>

                        <option value="Urgente">
                            Urgente e importante
                        </option>

                        <option value="Importante">
                            Importante, no urgente
                        </option>

                        <option value="Delegar">
                            Urgente, no importante
                        </option>

                        <option value="Secundario">
                            Ni urgente ni importante
                        </option>
                    </select>
                </div>

                <div class="col-12 col-md-6">
                    <label for="inputFecha" class="form-label">
                        Fecha de entrega
                    </label>

                    <div class="input-group">
                        <span class="input-group-text">
                            <i class="bi bi-calendar-event"></i>
                        </span>

                        <input
                            type="date"
                            class="form-control"
                            id="inputFecha"
                            required
                        >
                    </div>
                </div>

                <div
                    class="col-12"
                    id="alertas-formulario"
                    aria-live="polite"
                ></div>

                <div class="col-12">
                    <div class="form-actions">

                        <button
                            type="button"
                            class="btn btn-cancelar"
                            data-bs-dismiss="offcanvas"
                        >
                            Cancelar
                        </button>

                        <button
                            type="submit"
                            class="btn btn-principal"
                            id="btnGuardarTarea"
                        >
                            <i class="bi bi-check2"></i>
                            Guardar tarea
                        </button>

                    </div>
                </div>

            </div>
        </form>
    </div>
`;

// Insertar un componente si su contenedor existe
function insertarComponente(id, contenido) {
    const elemento = document.getElementById(id);

    if (elemento) {
        elemento.innerHTML = contenido;
    }
}

// Inicializar todos los componentes
function inicializarComponentes() {
    insertarComponente("header-nav", headerHTML);
    insertarComponente("nav-container", navHTML);
    insertarComponente("mobile-navigation", mobileNavHTML);
    insertarComponente("offcanvasNuevaTarea", modalNuevaTarea);
}

// Los scripts se cargarán utilizando defer
inicializarComponentes();