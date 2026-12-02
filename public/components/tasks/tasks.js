class tasks extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" })
    }
    connectedCallback() {
        this.shadowRoot.innerHTML = `
       <link rel="stylesheet" href = "public/components/tasks/tasks.css"/>     
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
    <main class="dashboard">
      <section class="page-heading">
        <div class="heading-text">
          <h1>My Tasks</h1>
        </div>
      </section>
      <section class="tasks-layout">
        <aside class="sidebar">
          <h3>
            <i class="fa-solid fa-filter"></i>
            Filter Tasks
          </h3>
          <div class="filter-list">
            <button class="filter active">
              <i class="fa-solid fa-border-all"></i>
              <span>All Tasks</span>
              <span class="count">6</span>
            </button>
            <button class="filter">
              <i class="fa-regular fa-circle"></i>
              <span>Active</span>
              <span class="count">1</span>
            </button>
            <button class="filter">
              <i class="fa-regular fa-circle-check"></i>
              <span>Completed</span>
              <span class="count">4</span>
            </button>
            <button class="filter">
              <i class="fa-solid fa-circle-exclamation"></i>
              <span>Overdue</span>
              <span class="count">1</span>
            </button>

            <button class="filter">
              <i class="fa-regular fa-star"></i>
              <span>Important</span>
              <span class="count">1</span>
            </button>
          </div>

          <div class="sidebar-decoration">
            <img src="/phptodo/public/images/full-leaf.png" alt="" />
          </div>
        </aside>
        <section class="task-content">
          <div class="add-task-bar">
            <i class="fa-solid fa-magnifying-glass search-icon"></i>
            <input type="text" placeholder="Add a new task..." aria-label="New task" />
            <button class="add-btn">
              <i class="fa-solid fa-plus"></i>
              Add Task
            </button>
          </div>
          <div class="task-list">
            <article class="task-row">
              <button class="task-check" aria-label="Mark complete"></button>

              <div class="task-info">
                <h3>Finish PHP project</h3>
                <p>Complete the todo app with all features</p>
              </div>

              <div class="task-date">
                <i class="fa-regular fa-calendar"></i>
                <span>Nov 25, 2025</span>
              </div>

              <button class="task-action" aria-label="Edit task">
                <i class="fa-regular fa-pen-to-square"></i>
              </button>

              <button class="task-action delete" aria-label="Delete task">
                <i class="fa-regular fa-trash-can"></i>
              </button>
            </article>
            </div>
          <footer class="task-footer">
            <p>Showing 1–6 of 6 tasks</p>

            <div class="page">
              <button aria-label="Previous page">
                <i class="fa-solid fa-chevron-left"></i>
              </button>
              <button class="current-page">1</button>
              <button aria-label="Next page">
                <i class="fa-solid fa-chevron-right"></i>
              </button>
            </div>
          </footer>
        </section>
      </section>
    </main>


        
        `
    }
}
customElements.define("task-page", tasks)