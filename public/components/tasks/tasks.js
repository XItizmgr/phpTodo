class tasks extends HTMLElement{
    constructor(){
        super();
        this.attachShadow({mode:"open"})
    }
    connectedCallback(){
        this.shadowRoot.innerHTML = `
        
        
        `
    }
}
customElements.define("task-page",tasks)