import styles from "./ui-inventory.css?inline";

class UiInventory extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.isOpen = false;
    this._items = null;
    this._renderItem = null;
  }

  setIsOpen() {
    this.isOpen = !this.isOpen;
    this.render();
  }

  set items(value) {
    this._items = value;
    if (this.isConnected) this.render();
  }

  set renderItem(fn) {
    this._renderItem = fn;
    if (this.isConnected) this.render();
  }

  render() {
    if (!this._renderItem || !this._items) return;

    let html = `
      <style>${styles}</style>
      <div class="container" style="display: ${this.isOpen ? "block" : "none"};">
      <h1>Inventory: </h1>
        <div class="slots" >
        ${this._items
      .map((item, index) => this._renderItem(item, index))
      .join("")}
        </div>
      </div>
    `;

    this.shadowRoot.innerHTML = html;
  }

  connectedCallback() {
    this.render();
    let ispress = false;

    document.addEventListener("keydown", (e) => {
      if (ispress) return;

      if (e.key === "e" || e.key === "у") {
        this.setIsOpen();
        this.render();
      } else if (e.key === "Escape") {
        this.isOpen = false;
      }
      this.render();
      ispress = true;
    });
    document.addEventListener("keyup", (e) => {
      ispress = false;
    });
  }
}

customElements.define("ui-inventory", UiInventory);
