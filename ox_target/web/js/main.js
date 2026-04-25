import { createOptions } from "./createOptions.js";

const optionsWrapper = document.getElementById("options-wrapper");
const body = document.body;
const eye = document.getElementById("eyeSvg");
let optionElements = [];
let selectedIndex = 1;

function createControlsHint() {
  const hint = document.createElement("div");
  hint.className = "control-hint";
  hint.innerHTML = `
    <span class="control-pill key-e">E</span>
    <span class="control-text">Udfør</span>
    <span class="control-pill arrows">↑ ↓</span>
    <span class="control-text">Skift</span>
  `;

  optionsWrapper.appendChild(hint);
}

function setSelected(index) {
  if (!optionElements.length) {
    selectedIndex = 1;
    return;
  }

  selectedIndex = Math.max(1, Math.min(index, optionElements.length));

  optionElements.forEach((element, idx) => {
    element.classList.toggle("is-selected", idx + 1 === selectedIndex);
  });
}

window.addEventListener("message", (event) => {
  switch (event.data.event) {
    case "visible": {
      body.style.visibility = event.data.state ? "visible" : "hidden";
      if (!event.data.state) {
        optionsWrapper.innerHTML = "";
        optionElements = [];
        selectedIndex = 1;
      }
      return eye.classList.remove("eye-hover");
    }

    case "leftTarget": {
      optionsWrapper.innerHTML = "";
      optionElements = [];
      selectedIndex = 1;
      return eye.classList.remove("eye-hover");
    }

    case "setTarget": {
      eye.classList.add("eye-hover");
      optionsWrapper.innerHTML = "";
      optionElements = [];
      createControlsHint();

      if (event.data.options) {
        for (const type in event.data.options) {
          event.data.options[type].forEach((data, id) => {
            const option = createOptions(type, data, id + 1);
            if (option) optionElements.push(option);
          });
        }
      }

      if (event.data.zones) {
        for (let i = 0; i < event.data.zones.length; i++) {
          event.data.zones[i].forEach((data, id) => {
            const option = createOptions("zones", data, id + 1, i + 1);
            if (option) optionElements.push(option);
          });
        }
      }

      return setSelected(event.data.selected || 1);
    }

    case "setSelected": {
      return setSelected(event.data.selected || 1);
    }
  }
});
