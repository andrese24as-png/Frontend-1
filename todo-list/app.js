document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('userInput');
    const textInput = form.querySelector('input[type="text"]');
    const listContainer = document.getElementById('list-container');
    const stats = document.getElementById('stats');

    const STORAGE_KEY = 'todoTasks_v1';

    let tasks = loadTasks();
    renderTasks();
    updateStats();

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = textInput.value.trim();
        if (!text) return;
        const task = { id: Date.now().toString(), text, completed: false };
        tasks.push(task);
        saveTasks();
        renderTasks();
        updateStats();
        textInput.value = '';
        textInput.focus();
    });

    function createTaskElement(task) {
        const wrapper = document.createElement('div');
        wrapper.className = 'task-conatiner';
        wrapper.id = task.id;

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = !!task.completed;
        checkbox.addEventListener('change', () => {
            task.completed = checkbox.checked;
            saveTasks();
            updateStats();
            if (task.completed) wrapper.style.opacity = '0.7'; else wrapper.style.opacity = '1';
        });

        const label = document.createElement('label');
        label.textContent = task.text;

        const del = document.createElement('img');
        del.src = './imagenes/eliminar.png';
        del.className = 'cloteBtn';
        del.alt = 'Eliminar';
        del.addEventListener('click', () => {
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            renderTasks();
            updateStats();
        });

        wrapper.appendChild(checkbox);
        wrapper.appendChild(label);
        wrapper.appendChild(del);

        if (task.completed) wrapper.style.opacity = '0.7';

        return wrapper;
    }

    function renderTasks() {
        listContainer.innerHTML = '';
        tasks.forEach(t => listContainer.appendChild(createTaskElement(t)));
    }

    function updateStats() {
        const total = tasks.length;
        const completed = tasks.filter(t => t.completed).length;
        const pending = total - completed;
        stats.textContent = `Tareas pendientes: ${pending}  Tareas completadas: ${completed}`;
    }

    function saveTasks() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }

    function loadTasks() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return [];
            return JSON.parse(raw);
        } catch (e) {
            console.error('Error cargando tareas:', e);
            return [];
        }
    }
});