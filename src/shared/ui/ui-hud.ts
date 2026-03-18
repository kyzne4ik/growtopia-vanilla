class UiHud extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.rendered = false;
  }

  render() {
    this.shadowRoot.innerHTML = `
      <ui-slot></ui-slot>
    `;
  }

  connectedCallback() {
    if (!this.rendered) {
      this.render();
      this.rendered = true;
    }
  }
}

customElements.define("ui-hud", UiHud);
