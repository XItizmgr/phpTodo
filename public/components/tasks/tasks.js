class Tasks extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });

    this.tasks = [];
    this.currentFilter = "all";
  }
  connectedCallback() {
    this.shadowRoot.innerHTML = `
    <link rel="stylesheet" href="public/components/tasks/tasks.css" />
<main class="dashboard">
  <img src="/PhpTodo/public/images/Firefly.png" alt="" class="decor decor-top-left" />
  <img src="/PhpTodo/public/images/flower-line.png" alt="" class="decor decor-top-right-flower" />
  <img src="/PhpTodo/public/images/full-leaf.png" alt="" class="decor decor-part" />

  <section class="page-heading">
    <div class="heading-text">
      <h1>My Tasks</h1>
    </div>
  </section>

  <section class="tasks-layout">
    <aside class="sidebar">
      <h3>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
        </svg>
        Filter Tasks
      </h3>
      <div class="filter-list">
        <button class="filter active">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="14" width="7" height="7" rx="1" />
            <rect x="3" y="14" width="7" height="7" rx="1" />
          </svg>
          <span>All Tasks</span>
          <span class="count" id = "all-count">0</span>
        </button>
        <button class="filter">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9" /></svg>
          <span>Active</span>
          <span class="count" id="active-count">0</span>
        </button>
        <button class="filter">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          <span>Completed</span>
          <span class="count" id="completed-count">0</span>
        </button>
      </div>
    
    </aside>
    <section class="task-content">
      <div class="add-task-bar">
        <div class="input-wrapper">
          <input type="text" placeholder="Add a new task..." aria-label="New task" />
        </div>
        <button class="add-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add Task
        </button>
      </div>
      <div class="task-list">
       
      </div>
      <footer class="task-footer">
        <p>Showing 1–6 of 6 tasks</p>
        <div class="page">
          <button aria-label="Previous page">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
          </button>
          <button class="current-page">1</button>
          <button aria-label="Next page">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
          </button>
        </div>
      </footer>
    </section>
  </section>
</main>

    `;
    this.setupTasks();
  }
  updateTasksCounts() {
    const total = this.tasks.length
    const active = this.tasks.filter(
      task => Number(task.is_complete) === 0
    ).length

    const completed = this.tasks.filter(task =>
      Number(task.is_complete) === 1
    ).length;
    this.shadowRoot.querySelector("#all-count").textContent = total;
    this.shadowRoot.querySelector("#active-count").textContent = active;
    this.shadowRoot.querySelector("#completed-count").textContent = completed;

  }
  filterTasks() {
    let filteredTasks = this.tasks;
    if (this.currentFilter === "active") {
      filteredTasks = this.tasks.filter(
        task => Number(task.is_complete) === 0
      );
    } else if (this.currentFilter === "completed") {
      filteredTasks = this.tasks.filter(
        task => Number(task.is_complete) === 1
      );
    }
    this.displayTasks(filteredTasks);
  }

  setupTasks() {
    const input = this.shadowRoot.querySelector(".input-wrapper input");
    const addbtn = this.shadowRoot.querySelector(".add-btn");
    addbtn.addEventListener("click", () => {
      this.addTask(input);
    });
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        this.addTask(input);
      }
    });

    this.loadTasks();
    const filters = this.shadowRoot.querySelectorAll(".filter");
    filters.forEach(btn => {
      btn.addEventListener("click", () => {
        filters.forEach(filter => filter.classList.remove("active"));
        btn.classList.add("active");
        const filterName = btn.querySelector("span").textContent.trim();
        this.currentFilter = filterName.toLowerCase() === "all tasks"
          ? "all"
          : filterName.toLowerCase();
        this.filterTasks();
      })
    })


  }
  async addTask(input) {
    const title = input.value.trim();

    if (title === "") {
      alert("Please enter a task.");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);

    const response = await fetch("backend/tasks/add_tasks.php", {
      method: "POST",
      body: formData
    });

    const result = await response.json();

    if (result.success) {
      input.value = "";
      this.loadTasks();
    } else {
      alert(result.message);
    }

  }

  async loadTasks() {
    const response = await fetch('backend/tasks/get_tasks.php')
    const tasks = await response.json();
    this.tasks = tasks
    this.updateTasksCounts();

    const tasklist = this.shadowRoot.querySelector(".task-list");
    tasklist.innerHTML = '';

    tasks.forEach(task => {
      tasklist.innerHTML += `
     <article class="task-row ${Number(task.is_complete) === 1 ? 'completed' : ''}" data-id="${task.id}">
          <button class="task-check"  aria-label="Mark complete" data-id="${task.id}">
            ${Number(task.is_complete) === 1 ? `
               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            ` : ''}
            </button>
          <div class="task-info">
            <h3>${task.title}</h3>
          </div>
          <div class="task-date">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span>${task.created_at}</span>
          </div>
          <div class="task-actions-group">
            <button class="task-action edit" aria-label="Edit task" data-id="${task.id}"${Number(task.is_complete) === 1 ? 'disabled' : ''}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
              </svg>
            </button>

            <button class="task-action delete" aria-label="Delete task" data-id="${task.id}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                <line x1="10" y1="11" x2="10" y2="17" />
                <line x1="14" y1="11" x2="14" y2="17" />
              </svg>
            </button>
          </div>
        </article>
    `
    });
    tasklist.querySelectorAll(".delete").forEach(button => {
      button.addEventListener("click", () => {
        const taskId = button.dataset.id;
        this.deleteTask(taskId);
      });
    });
    tasklist.querySelectorAll(".task-check").forEach(button => {
      button.addEventListener("click", () => {
        const taskId = button.dataset.id;
        this.completeTask(taskId);
      });
    });
    tasklist.querySelectorAll(".edit").forEach(button => {
      button.addEventListener("click", () => {
        const taskId = button.dataset.id;
        this.editTask(taskId);
      });
    });
  }

  editTask(taskId) {
    const taskRow = this.shadowRoot.querySelector(
      `.task-row[data-id="${taskId}"]`
    );

    if (taskRow.classList.contains("completed")) return;

    const taskTitle = taskRow.querySelector(".task-info h3");
    const oldTitle = taskTitle.textContent;

    const input = document.createElement("input");
    input.type = "text";
    input.value = oldTitle;
    input.classList.add("edit-input");

    taskTitle.replaceWith(input);

    const actions = taskRow.querySelector(".task-actions-group");

    actions.innerHTML = `
    <button class="save-edit">Save</button>
    <button class="cancel-edit">Cancel</button>
  `;

    actions.querySelector(".save-edit").addEventListener("click", () => {
      this.saveTask(taskId, input.value);
    });

    actions.querySelector(".cancel-edit").addEventListener("click", () => {
      this.loadTasks();
    });

    input.focus();
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        this.saveTask(taskId, input.value);
      }

      if (event.key === "Escape") {
        this.loadTasks();
      }
    });
  }

  async saveTask(taskId, newTitle) {
    const formData = new FormData();
    formData.append("id", taskId)
    formData.append("title", newTitle.trim())
    const response = await fetch("backend/tasks/edit_tasks.php", {
      method: "POST",
      body: formData
    });
    const result = await response.json();
    if (result.success) {
      this.loadTasks();
    } else {
      alert(result.message);
    }
  }

  async completeTask(taskId) {
    const formData = new FormData();
    formData.append("id", taskId);
    const response = await fetch("backend/tasks/complete_tasks.php", {
      method: "POST",
      body: formData
    });
    const result = await response.json();
    if (result.success) {
      this.loadTasks();
    } else {
      alert(result.message);
    }


  }

  async deleteTask(taskId) {
    const confirmDelete = confirm("Are you sure you want to delete this task?");
    if (!confirmDelete) {
      return;
    }
    const formData = new FormData();
    formData.append("id", taskId);
    const response = await fetch("backend/tasks/delete_tasks.php", {
      method: "POST",
      body: formData
    });
    const result = await response.json();
    if (result.success) {
      this.loadTasks();
    } else {
      alert(result.message);
    }
  }

}

customElements.define("task-page", Tasks);