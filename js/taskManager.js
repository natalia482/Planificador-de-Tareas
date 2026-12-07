class TaskManager {
    constructor(currentId = 0) {
        this.tasks = [];
        this.currentId = currentId;
    }

    // Validar la información antes de guardar
    validateTask(task) {
        const fields = [
            task.nameProjects,
            task.nameTask,
            task.description,
            task.priority,
            task.entrega
        ];

        if (fields.some(value =>
            typeof value !== "string" || value.trim() === ""
        )) {
            throw new Error("Completa todos los campos.");
        }

        const priorities = [
            "Urgente",
            "Importante",
            "Delegar",
            "Secundario"
        ];

        if (!priorities.includes(task.priority)) {
            throw new Error("La prioridad no es válida.");
        }

        const date = new Date(`${task.entrega}T00:00:00Z`);

        if (
            !/^\d{4}-\d{2}-\d{2}$/.test(task.entrega) ||
            Number.isNaN(date.getTime()) ||
            date.toISOString().slice(0, 10) !== task.entrega
        ) {
            throw new Error("La fecha de entrega no es válida.");
        }

        if (!["PORHACER", "Completada"].includes(task.status)) {
            throw new Error("El estado de la tarea no es válido.");
        }
    }

    // Crear una nueva tarea
    addTask(
        nameProjects,
        nameTask,
        description,
        priority,
        entrega,
        status = "PORHACER"
    ) {
        const task = {
            id: this.currentId + 1,
            nameProjects: nameProjects.trim(),
            nameTask: nameTask.trim(),
            description: description.trim(),
            priority,
            entrega,
            status
        };

        this.validateTask(task);

        this.save([...this.tasks, task], task.id);

        return task;
    }

    // Obtener todas las tareas
    getTasks() {
        return this.tasks.map(task => ({ ...task }));
    }

    // Buscar una tarea por su identificador
    findTask(taskId) {
        const task = this.tasks.find(
            task => task.id === Number(taskId)
        );

        return task ? { ...task } : undefined;
    }

    // Editar una tarea existente
    updateTask(taskId, updatedData) {
        const task = this.findTask(taskId);

        if (!task) {
            throw new Error("La tarea no existe.");
        }

        const updatedTask = {
            ...task,
            ...updatedData,
            id: task.id
        };

        this.validateTask(updatedTask);

        const updatedTasks = this.tasks.map(item =>
            item.id === task.id ? updatedTask : item
        );

        this.save(updatedTasks);

        return updatedTask;
    }

    // Eliminar una tarea
    deleteTask(taskId) {
        if (!this.findTask(taskId)) {
            throw new Error("La tarea no existe.");
        }

        const updatedTasks = this.tasks.filter(
            task => task.id !== Number(taskId)
        );

        this.save(updatedTasks);
    }

    // Cambiar el estado de una tarea
    toggleTask(taskId) {
        const task = this.findTask(taskId);

        if (!task) {
            throw new Error("La tarea no existe.");
        }

        const status = task.status === "Completada"
            ? "PORHACER"
            : "Completada";

        return this.updateTask(taskId, { status });
    }

    // Guardar las tareas en LocalStorage
    save(tasks = this.tasks, currentId = this.currentId) {
        localStorage.setItem("tasks", JSON.stringify(tasks));

        this.tasks = tasks;
        this.currentId = currentId;

        // El identificador es un dato auxiliar
        try {
            localStorage.setItem("currentId", String(currentId));
        } catch (error) {
            console.warn("No se pudo guardar el identificador.", error);
        }
    }

    // Recuperar las tareas almacenadas
    load() {
        const storedTasks = localStorage.getItem("tasks");
        const storedId = Number(localStorage.getItem("currentId"));

        const tasks = storedTasks === null
            ? []
            : JSON.parse(storedTasks);

        if (!Array.isArray(tasks)) {
            throw new Error("Los datos almacenados no son válidos.");
        }

        const ids = new Set();
        let highestId = 0;

        tasks.forEach(task => {
            if (
                !task ||
                !Number.isSafeInteger(task.id) ||
                task.id <= 0 ||
                ids.has(task.id)
            ) {
                throw new Error("Hay identificadores inválidos.");
            }

            this.validateTask(task);

            ids.add(task.id);
            highestId = Math.max(highestId, task.id);
        });

        this.tasks = tasks;

        this.currentId = Math.max(
            Number.isSafeInteger(storedId) ? storedId : 0,
            highestId
        );
    }
}