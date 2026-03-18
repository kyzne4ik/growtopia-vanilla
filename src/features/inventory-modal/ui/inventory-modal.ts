import { useInventory } from "../../../entities/inventory/model/use-inventory";
import { useBuildMode } from "../../engine/core/components/BuildMode.js";

class InventoryModal extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.rendered = false;
    this.inventory = useInventory();
    this.unsubscribe = null;
  }

  render() {
    const build = useBuildMode();

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: contents;
          user-select: none;
        }
        
        .hud {
          position: absolute;
          background-color: red;
          display: flex;
        }
        .hud > *:hover {
          opacity: 0.5;
        }
      </style>
      <span class="hud"> 
        <p class="punch">${build.buildMode ? "build" : "punch"}</p>
        <ui-slot
          name="${this.inventory.currentItem?.name ?? "empty"}" 
          icon="${this.inventory.currentItem?.icon ?? ""}"
        ></ui-slot>
      </span>
      <ui-inventory></ui-inventory>
    `;

    const uiInventory = this.shadowRoot.querySelector("ui-inventory");
    if (!uiInventory) return;

    this.shadowRoot.querySelector(".punch").addEventListener("click", () => {
      build.buildMode = !build.buildMode;
      this.render();
    });

    setTimeout(() => {
      uiInventory.items = this.inventory.getInventory();
      console.log(uiInventory.items);
      uiInventory.renderItem = ({ name, icon, id }) => {
        return `<ui-slot data-id="${id}" name="${name}" icon="${icon}"></ui-slot>`;
      };

      uiInventory.addEventListener("slotclick", (e) => {
        const curItem = this.inventory.getItem(e.detail.id);
        console.log(curItem);
        this.inventory.setCurrentItem(curItem);
        this.render();
      });
    }, 0);
  }

  connectedCallback() {
    if (!this.rendered) {
      this.render();
      this.rendered = true;
    }
    this.unsubscribe = this.inventory.subscribe(() => this.render());
  }

  disconnectedCallback() {
    if (this.unsubscribe) {
      this.unsubscribe();
    }
  }
}

customElements.define("inventory-modal", InventoryModal);
