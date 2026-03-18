const DEFAULT_ICON_SRC = "../../assets/blocks/default.png";

class UiSlot extends HTMLElement {
  static get observedAttributes() {
    return ["name", "icon"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.rendered = false;
  }

  render() {
    let html = `
      <style>
        :host {
          cursor: pointer;
          background-color: darkolivegreen;
        }
        :host(:hover) {
          background-color: green;
        }
        img {
          height: 60px;
          width: auto;
        }
      </style>
      <img alt="block-icon" src="${this.getAttribute("icon") ?? DEFAULT_ICON_SRC}">
      <p>${this.getAttribute("name") ?? "empty"}</p>
    `;

    this.shadowRoot.innerHTML = html;
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === "name" || name === "icon") {
      this.render();
    }
  }

  connectedCallback() {
    if (!this.rendered) {
      this.render();
      this.rendered = true;
    }

    this.addEventListener("click", () => {
      this.dispatchEvent(
        new CustomEvent("slotclick", {
          bubbles: true,
          composed: true,
          detail: {
            id: this.getAttribute("data-id"),
            name: this.getAttribute("name"),
            icon: this.getAttribute("icon"),
          },
        }),
      );
    });
  }
}

customElements.define("ui-slot", UiSlot);
