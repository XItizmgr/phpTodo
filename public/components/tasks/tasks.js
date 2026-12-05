class Tasks extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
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
          <span class="count">6</span>
        </button>
        <button class="filter">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9" /></svg>
          <span>Active</span>
          <span class="count">1</span>
        </button>
        <button class="filter">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          <span>Completed</span>
          <span class="count">4</span>
        </button>
        <button class="filter overdue">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="9" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <span>Overdue</span>
          <span class="count">1</span>
        </button>
        <button class="filter">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
          <span>Important</span>
          <span class="count">1</span>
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
 setupTasks() {
    const input = this.shadowRoot.querySelector(".input-wrapper input");
    const addbtn = this.shadowRoot.querySelector(".add-btn");

    addbtn.addEventListener("click", () => {
        this.addTask(input);
    });
}
async addTask(input) {
  
  
}
}

customElements.define("task-page", Tasks);