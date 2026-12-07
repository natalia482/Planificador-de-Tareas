<div align="center">

# Planificador de Tareas

### Organiza tus ideas, alcanza tus metas.

Aplicación web para la organización personal,
gestión de actividades y seguimiento de proyectos.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)

[![Demo](https://img.shields.io/badge/Ver_Demostración-789881?style=for-the-badge&logo=github&logoColor=white)](https://natalia482.github.io/Planificador-de-Tareas/)

[![Figma](https://img.shields.io/badge/Diseño_en_Figma-DAB6C4?style=for-the-badge&logo=figma&logoColor=black)](https://www.figma.com/design/bF6rfJM7mpKZnVvtmNaJEw/Planificador-de-tareas)

</div>

---

## Descripción

Planificador de Tareas es una aplicación web desarrollada
para facilitar la organización personal, gestionar actividades
y establecer prioridades mediante la Matriz de Eisenhower.

La aplicación permite almacenar las tareas de manera local
y consultar la información desde diferentes vistas.

## Funcionalidades

- Creación, edición y eliminación de tareas.
- Cambio de estado entre pendiente y completada.
- Almacenamiento local mediante LocalStorage.
- Clasificación de tareas por prioridad.
- Búsqueda y filtros de actividades.
- Indicadores de productividad.
- Matriz de Eisenhower.
- Organización de actividades diarias.
- Calendario mensual interactivo.
- Agrupación de actividades por proyecto.
- Seguimiento del progreso de los proyectos.
- Recordatorios de próximas fechas de entrega.
- Identificación de tareas vencidas.
- Diseño responsive.

## Secciones

| Sección | Descripción |
|---|---|
| Inicio | Panel general de tareas y productividad. |
| Mi Día | Organización de las actividades diarias. |
| Calendario | Visualización mensual de fechas de entrega. |
| Proyectos | Agrupación y progreso de actividades. |
| Recordatorios | Seguimiento de vencimientos. |

## Tecnologías

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura de la aplicación. |
| CSS3 | Diseño y personalización visual. |
| Bootstrap 5.3.3 | Componentes y diseño responsive. |
| Bootstrap Icons | Iconografía. |
| JavaScript | Lógica y manipulación del DOM. |
| LocalStorage | Persistencia local de datos. |
| Figma | Diseño y prototipado. |
| Git y GitHub | Control de versiones. |
| Trello | Gestión del desarrollo. |

## Estructura del proyecto

```text
Planificador-de-Tareas/
├── css/
│   ├── styles.css
│   └── calendar.css
├── html/
│   ├── midia.html
│   ├── calendario.html
│   ├── proyectos.html
│   └── recordatorio.html
├── js/
│   ├── taskManager.js
│   ├── nav.js
│   ├── app.js
│   └── calendar.js
├── index.html
├── .gitignore
├── package.json
└── README.md
```

## Arquitectura

El proyecto utiliza una estructura basada en responsabilidades:

- TaskManager: gestión, validación y persistencia de tareas.
- nav.js: componentes reutilizables de navegación.
- app.js: eventos, formularios y renderizado de las vistas.
- calendar.js: generación y navegación del calendario.

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/natalia482/Planificador-de-Tareas.git
```

Ingresar a la carpeta del proyecto:

```bash
cd Planificador-de-Tareas
```

Abrir el proyecto en Visual Studio Code y ejecutar
el archivo index.html mediante Live Server.

Se requiere conexión a internet para cargar Bootstrap,
Bootstrap Icons y Google Fonts desde sus CDN.

## Persistencia de datos

Las tareas se almacenan mediante LocalStorage.

La información permanece disponible después de recargar
la página, siempre que se utilice el mismo navegador y origen.

Actualmente no existe sincronización entre dispositivos
ni almacenamiento en una base de datos externa.

## Futuras mejoras

- Gestión independiente de proyectos.
- Subtareas y listas de verificación.
- Tareas recurrentes.
- Notificaciones del navegador.
- Exportación e importación de datos.
- Pruebas automatizadas.
- Autenticación de usuarios.
- Integración con una API REST.

## Autora

Natalia Villalobos

[GitHub](https://github.com/natalia482)