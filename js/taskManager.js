class TaskManager {

    constructor() {
        this.tasks = [];

        const isLocal = [
            "localhost",
            "127.0.0.1"
        ].includes(window.location.hostname);

        this.apiUrl = isLocal
            ? "http://localhost:8080/api/tasks"
            : "https://planificador-backend-r0n5.onrender.com/api/tasks";
    }

    /* Realizar peticiones HTTP */

    async request(path = "", method = "GET", body = null) {

        const options = {
            method: method
        };

        if (body !== null) {
            options.headers = {
                "Content-Type": "application/json"
            };

            options.body = JSON.stringify(body);
        }

        let response;

        try {
            response = await fetch(
                `${this.apiUrl}${path}`,
                options
            );
        } catch (error) {
            throw new Error(
                "No fue posible conectar con el servidor. " +
                "Verifica que Spring Boot esté ejecutándose."
            );
        }

        if (!response.ok) {

            const errorData = await response.json()
                .catch(() => ({}));

            const detalles = errorData.errors
                ? Object.values(errorData.errors).join(". ")
                : "";

            throw new Error(
                detalles ||
                errorData.message ||
                `Error HTTP ${response.status}`
            );
        }

        /* DELETE devuelve 204 sin contenido */

        if (response.status === 204) {
            return null;
        }

        return await response.json();
    }

    /* Convertir datos del backend al formato del frontend */

    fromApi(task) {

        return {
            id: task.id,
            nameProjects: task.projectName,
            nameTask: task.name,
            description: task.description || "",
            priority: task.priority,
            entrega: task.dueDate,

            status: task.status === "DONE"
                ? "Completada"
                : "PORHACER",

            apiStatus: task.status
        };
    }

    /* Convertir datos del frontend al formato del backend */

    toApi(task) {

        const status = task.status === "Completada"
            ? "DONE"
            : task.apiStatus === "IN_PROGRESS"
                ? "IN_PROGRESS"
                : "PENDING";

        return {
            name: task.nameTask,
            description: task.description,
            projectName: task.nameProjects,
            priority: task.priority,
            dueDate: task.entrega,
            status: status
        };
    }

    /* Consultar tareas almacenadas en memoria */

    getTasks() {

        return this.tasks.map(task => ({ ...task }));
    }

    /* Buscar una tarea */

    findTask(taskId) {

        const task = this.tasks.find(
            item => item.id === Number(taskId)
        );

        return task ? { ...task } : undefined;
    }

    /* GET: cargar tareas desde PostgreSQL */

    async load() {

        const data = await this.request();

        if (!Array.isArray(data)) {
            throw new Error(
                "El servidor devolvió información no válida."
            );
        }

        this.tasks = data.map(
            task => this.fromApi(task)
        );

        return this.getTasks();
    }

    /* POST: crear una tarea */

    async addTask(
        nameProjects,
        nameTask,
        description,
        priority,
        entrega,
        status = "PORHACER"
    ) {

        const task = {
            nameProjects: nameProjects.trim(),
            nameTask: nameTask.trim(),
            description: description.trim(),
            priority,
            entrega,
            status
        };

        const createdTask = await this.request(
            "",
            "POST",
            this.toApi(task)
        );

        const newTask = this.fromApi(createdTask);

        this.tasks.push(newTask);

        return { ...newTask };
    }

    /* PUT: actualizar una tarea */

    async updateTask(taskId, updatedData) {

        const task = this.findTask(taskId);

        if (!task) {
            throw new Error("La tarea no existe.");
        }

        const updatedTask = {
            ...task,
            ...updatedData,
            id: task.id
        };

        /* Si cambia el estado, actualizar su equivalencia */

        if (updatedData.status !== undefined) {

            updatedTask.apiStatus =
                updatedData.status === "Completada"
                    ? "DONE"
                    : "PENDING";
        }

        const response = await this.request(
            `/${task.id}`,
            "PUT",
            this.toApi(updatedTask)
        );

        const savedTask = this.fromApi(response);

        this.tasks = this.tasks.map(item =>
            item.id === task.id ? savedTask : item
        );

        return { ...savedTask };
    }

    /* Cambiar el estado de una tarea */

    async toggleTask(taskId) {

        const task = this.findTask(taskId);

        if (!task) {
            throw new Error("La tarea no existe.");
        }

        const status = task.status === "Completada"
            ? "PORHACER"
            : "Completada";

        return await this.updateTask(
            taskId,
            { status }
        );
    }

    /* DELETE: eliminar una tarea */

    async deleteTask(taskId) {

        const task = this.findTask(taskId);

        if (!task) {
            throw new Error("La tarea no existe.");
        }

        await this.request(
            `/${task.id}`,
            "DELETE"
        );

        this.tasks = this.tasks.filter(
            item => item.id !== task.id
        );
    }
}