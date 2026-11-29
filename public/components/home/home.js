class home extends HTMLElement {
    constructor() {
        super()
        this.attachShadow({ mode: "open" })
    }

    connectedCallback() {
        this.shadowRoot.innerHTML = `
        <link rel="stylesheet" href="/phptodo/public/components/home/home.css">
    <main class="home-page">
  <section class="hero">
    <div class="hero-eyebrow">
      <span>A LITTLE</span>
    </div>
    <h1 class="hero-title">PROGRESS<span>.</span></h1>
    <div class="hero-art">
      <div class="hero-art-bg">
        <img src="/phptodo/public/images/flower-line.png" alt="hero-image" />
      </div>
      <div class="hero-content">
        <p>
          Organize yourr daily<br />
          thought and plan ur<br />
          day with us. XITIZ.
        </p>
        <div class="hero-actions">
          <a href="/phptodo/register.php" class="btn-primary"> Register </a>
        </div>
      </div>
      <div class="hero-tagline">
        <p>
          Some time calm mind. <br />
          into more focused you.
        </p>
        <span></span>
      </div>
      <img src="/phptodo/public/images/leaf.png" alt="" class="hero-leaf-top" />
      <img src="/phptodo/public/images/leaf.png" alt="" class="hero-leaf-side" />
    </div>
  </section>
</main>

    
    
    `
    }
}
customElements.define("home-page", home);