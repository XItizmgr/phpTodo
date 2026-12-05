class Navbar extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" })
  }

  connectedCallback() {

    const username = this.getAttribute('username')
    let buttonHtml;
    if (username) {
      const accpic = username.charAt(0).toUpperCase();

      buttonHtml = `
      <div class = "profile ">
        <button class="profile-btn">${accpic}</button>
         <div class="profile-menu">
                    <button class="logout-btn">Logout</button>
          </div>

      </div>
      
      `

    } else {
      buttonHtml = `<button class="nav-btn">Log in</button>`;
    }

    this.shadowRoot.innerHTML = `
        <link rel="stylesheet" href="public/components/navbar/navbar.css"/>

        <header>
            <nav>
                <div class="nav-logo">
                    <span class="logo">XITIZ</span>
                </div>

                <ul class="nav-lists">
                    <li><a class="nav-list" href="index.php">Home</a></li>
                    <li><a class="nav-list" href="mytasks.php">My task</a></li>
                </ul>

                ${buttonHtml}
            </nav>
        </header>
        `

    const login = this.shadowRoot.querySelector(".nav-btn");

    if (login) {
      login.addEventListener("click", () => {
        window.location.href = "/PhpTodo/login.php";
      });
    }

    const profilebtn = this.shadowRoot.querySelector('.profile-btn')
    const profileMenu = this.shadowRoot.querySelector('.profile-menu')

    if (profilebtn) {
      profilebtn.addEventListener("click", () => {
        profileMenu.classList.toggle("show");
      })
    }
    const logoutbtn = this.shadowRoot.querySelector(".logout-btn")

    if (logoutbtn) {
      logoutbtn.addEventListener("click", () => {
        window.location.href = "backend/authentication/logout.php";
      })

    }

  }

}

customElements.define("nav-bar", Navbar)

