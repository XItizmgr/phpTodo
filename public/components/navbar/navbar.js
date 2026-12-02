class Navbar extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" })
  }

  connectedCallback() {
    this.shadowRoot.innerHTML = `
        <link rel="stylesheet" href = "public/components/navbar/navbar.css"/>
        <header>
      <nav>
        <div class="nav-logo">
          <span class="logo">XITIZ</span>
        </div>
        <ul class="nav-lists">
          <li><a class="nav-list" href="index.php">Home</a></li>
          <li><a class="nav-list" href="mytasks.php">My task</a></li>
        </ul>
        <button class="nav-btn">Log in</button>
      </nav>
    </header>

        `
    const login = this.shadowRoot.querySelector(".nav-btn");

    login.addEventListener("click", () => {
      window.location.href = "/phptodo/login.php";
    });
  }

}

customElements.define("nav-bar", Navbar)

