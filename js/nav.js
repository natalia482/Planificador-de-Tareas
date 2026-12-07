//Header 
const headerhtml=`<div class="container-fluid px-3 px-lg-4">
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
        </div>`;

//Nav
const navhtml = `
                <div class="sidebar-desktop">

                    <div class="sidebar-heading">
                        <span class="sidebar-label">ESPACIO PERSONAL</span>
                    </div>

                    <nav aria-label="Navegación principal">
                        <ul class="nav nav-pills flex-column nav-custom">

                            <li class="nav-item">
                                <a class="nav-link active"
                                   href="../index.html"
                                   aria-current="page">
                                    <i class="bi bi-house"></i>
                                    <span>Inicio</span>
                                </a>
                            </li>

                            <li class="nav-item">
                                <a class="nav-link" href="../html/midia.html">
                                    <i class="bi bi-brightness-high"></i>
                                    <span>Mi día</span>
                                </a>
                            </li>

                            <li class="nav-item">
                                <a class="nav-link" href="../html/calendario.html">
                                    <i class="bi bi-calendar-check"></i>
                                    <span>Calendario</span>
                                </a>
                            </li>

                            <li class="nav-item">
                                <a class="nav-link" href="../html/proyectos.html">
                                    <i class="bi bi-folder"></i>
                                    <span>Proyectos</span>
                                </a>
                            </li>

                            <li class="nav-item">
                                <a class="nav-link" href="../html/recordatorio.html">
                                    <i class="bi bi-grid-1x2"></i>
                                    <span>Recordatorio</span>
                                </a>
                            </li>

                        </ul>
                    </nav>

                    <div class="sidebar-footer">
                        <i class="bi bi-flower1"></i>
                        <p>
                            Pequeños pasos,
                            grandes logros.
                        </p>
                    </div>

                </div>
`;

//modal
const modalNuevatarea= `
 <div class="offcanvas-header task-offcanvas-header">
            <div>
                <span class="section-eyebrow">
                    ORGANIZA TUS ACTIVIDADES
                </span>

                <h3 class="offcanvas-title" id="offcanvasNuevaTareaLabel">
                    Nueva Tarea
                </h3>
            </div>

            <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Cerrar"></button>
        </div>

        <div class="offcanvas-body py-4">
            <form class="container task-form" id="form-Planificador">
                <div class="row g-3">

                    <!-- Proyecto -->
                    <div class="col-12 col-md-6">
                        <label for="inputProyecto" class="form-label">
                            Nombre del proyecto
                        </label>

                        <div class="input-group">
                            <span class="input-group-text">
                                <i class="bi bi-folder"></i>
                            </span>

                            <input type="text" class="form-control" id="inputProyecto" placeholder="Ej. Rediseño Web"
                                required>
                        </div>
                    </div>

                    <!-- Nombre de tarea -->
                    <div class="col-12 col-md-6">
                        <label for="inputTarea" class="form-label">
                            Nombre de la tarea
                        </label>

                        <div class="input-group">
                            <span class="input-group-text">
                                <i class="bi bi-check2-square"></i>
                            </span>

                            <input type="text" class="form-control" id="inputTarea" placeholder="Ej. Diseñar interfaz"
                                required>
                        </div>
                    </div>

                    <!-- Descripción -->
                    <div class="col-12">
                        <label for="textareaDescripcion" class="form-label">
                            Descripción
                        </label>

                        <textarea class="form-control" id="textareaDescripcion"
                            placeholder="Describe los detalles de la tarea..." rows="3" required></textarea>
                    </div>

                    <!-- Prioridad -->
                    <div class="col-12 col-md-6">
                        <label for="selectPrioridad" class="form-label">
                            Prioridad
                        </label>

                        <select class="form-select" id="selectPrioridad" required>
                            <option selected disabled value="">
                                Selecciona una prioridad
                            </option>

                            <option value="1">
                                Urgente e Importante
                            </option>

                            <option value="2">
                                Importante, No Urgente
                            </option>

                            <option value="3">
                                Urgente, No Importante
                            </option>

                            <option value="4">
                                Ni Urgente ni Importante
                            </option>
                        </select>
                    </div>

                    <!-- Fecha -->
                    <div class="col-12 col-md-6">
                        <label for="inputFecha" class="form-label">
                            Fecha de entrega
                        </label>

                        <div class="input-group">
                            <span class="input-group-text">
                                <i class="bi bi-calendar-event"></i>
                            </span>

                            <input type="date" class="form-control" id="inputFecha" required>
                        </div>
                    </div>

                    <!-- Alertas -->
                    <div class="col-12" id="contenedor-alertas" aria-live="polite"></div>

                    <!-- Acciones -->
                    <div class="col-12">
                        <div class="form-actions">
                            <button type="button" class="btn btn-cancelar" data-bs-dismiss="offcanvas">
                                Cancelar
                            </button>

                            <button type="submit" class="btn btn-principal">
                                <i class="bi bi-check2"></i>
                                Guardar Tarea
                            </button>
                        </div>
                    </div>

                </div>
            </form>
        </div>
`;

document.addEventListener("DOMContentLoaded", () =>{
    const contenedor = document.getElementById("nav-container");
    const header = document.getElementById("header-nav");
    const tareanueva = document.getElementById("offcanvasNuevaTarea");
    
    if (contenedor || header || tareanueva) {
        contenedor.innerHTML = navhtml;
        header.innerHTML = headerhtml;
        tareanueva.innerHTML = modalNuevatarea;
    }
});