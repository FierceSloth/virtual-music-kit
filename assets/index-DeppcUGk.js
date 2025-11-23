(function polyfill() {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) return;
  for (const link of document.querySelectorAll('link[rel="modulepreload"]')) processPreload(link);
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== "childList") continue;
      for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
    }
  }).observe(document, {
    childList: true,
    subtree: true
  });
  function getFetchOpts(link) {
    const fetchOpts = {};
    if (link.integrity) fetchOpts.integrity = link.integrity;
    if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
    if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
    else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
    else fetchOpts.credentials = "same-origin";
    return fetchOpts;
  }
  function processPreload(link) {
    if (link.ep) return;
    link.ep = true;
    const fetchOpts = getFetchOpts(link);
    fetch(link.href, fetchOpts);
  }
})();
class Component {
  #node = null;
  constructor({ tag = "div", className = "", text = "" }, ...children) {
    const node = document.createElement(tag);
    node.textContent = text;
    this.#node = node;
    if (Array.isArray(className)) {
      className.forEach((cls) => node.classList.add(cls));
    } else {
      node.className = className;
    }
    if (children) {
      children.forEach((child) => {
        node.append(child);
      });
    }
  }
  setText(text) {
    this.#node.textContent = text;
  }
  toggleClass(className) {
    this.#node.classList.toggle(className);
  }
  setAttribute(attribute, value) {
    this.#node.setAttribute(attribute, value);
  }
  removeAttribute(attribute) {
    this.#node.removeAttribute(attribute);
  }
  append(child) {
    this.#node.append(child.node);
  }
  appendChildren(children) {
    children.forEach((child) => {
      this.append(child);
    });
  }
  addListener(event, listener, options = false) {
    this.#node.addEventListener(event, listener, options);
  }
  destroy() {
    this.#node.remove();
  }
  get node() {
    return this.#node;
  }
}
class Popup extends Component {
  constructor({ text = "", key = "..." }) {
    super({
      className: "popup-overlay",
      text: ""
    });
    const mainText = new Component({
      className: ["popup-text", "popup-title"],
      text
    });
    const textKey = new Component({
      className: ["popup-text", "popup-key"],
      text: key
    });
    this.appendChildren([mainText, textKey]);
  }
  togglePopUp() {
    this.toggleClass("show");
  }
}
class Button extends Component {
  constructor({ purpose = "edit", className = [], text = "", keyData }) {
    super({
      tag: "button",
      className: ["button", ...className],
      text
    });
    if (purpose === "edit") {
      this.node.classList.add("edit");
      this.addListener("click", () => {
        this.node.blur();
        popup.togglePopUp();
        const popupKey = document.querySelector(".popup-key");
        popupKey.textContent = keyData.code.replace("Key", "").toUpperCase();
        const handleKey = (e) => {
          if (!e.code.startsWith("Key") || usedKeys[e.code]) {
            popup.toggleClass("error");
            setTimeout(() => {
              popup.toggleClass("error");
              document.addEventListener("keydown", handleKey, { once: true });
            }, 200);
          } else {
            delete usedKeys[keyData.code];
            usedKeys[e.code] = keyData.hz;
            keyData.code = e.code;
            const newKeyText = e.code.replace("Key", "").toUpperCase();
            const noteText = keyData.node.querySelector(".noteText");
            popupKey.textContent = newKeyText;
            document.addEventListener(
              "keydown",
              (event) => {
                if (event.code === "Enter") {
                  noteText.textContent = newKeyText;
                  popup.togglePopUp();
                  document.removeEventListener("keydown", handleKey);
                }
              },
              { once: true }
            );
          }
        };
        document.removeEventListener("keydown", handleKey);
        document.addEventListener("keydown", handleKey, { once: true });
      });
    }
    if (purpose === "submit") {
      const handle = () => {
        document.body.style.pointerEvents = "none";
        const blockKeys = (e) => e.stopPropagation();
        document.addEventListener("keydown", blockKeys, true);
        document.querySelector("h1").textContent = "Playing🎶";
        const keys = keyData.node.value.toUpperCase().split("");
        let index = 0;
        keys.forEach((letter) => {
          const hz = usedKeys[`Key${letter}`];
          if (!hz) return;
          const keyNode = document.querySelector(`[data-code="Key${letter}"]`);
          setTimeout(() => {
            keyNode.classList.add("active");
            setTimeout(() => keyNode.classList.remove("active"), 400);
            playNote(hz);
          }, index * 500);
          index += 1;
        });
        setTimeout(() => {
          document.body.style.pointerEvents = "auto";
          document.removeEventListener("keydown", blockKeys, true);
          document.querySelector("h1").textContent = "Virtual Xylophone";
        }, index * 500);
      };
      this.node.removeEventListener("click", handle);
      this.node.addEventListener("click", handle);
    }
  }
}
const XylophoneKeys = [
  { note: "Q", className: ["key--1"], color: "red", hz: 261.63, code: "KeyQ" },
  { note: "W", className: ["key--2"], color: "orange", hz: 293.66, code: "KeyW" },
  { note: "E", className: ["key--3"], color: "yellow", hz: 329.63, code: "KeyE" },
  { note: "R", className: ["key--4"], color: "green", hz: 349.23, code: "KeyR" },
  { note: "T", className: ["key--5"], color: "lightblue", hz: 392, code: "KeyT" },
  { note: "Y", className: ["key--6"], color: "blue", hz: 440, code: "KeyY" },
  { note: "U", className: ["key--7"], color: "blueviolet", hz: 493.88, code: "KeyU" }
];
let usedKeys = {};
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playNote(hz) {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "sine";
  osc.frequency.value = hz;
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(1e-4, audioCtx.currentTime + 0.6);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.6);
}
class XylophoneKey extends Component {
  constructor({ note, className = [], color, hz, code }) {
    super({
      tag: "button",
      className: ["key", ...className]
    });
    this.code = code;
    this.hz = hz;
    usedKeys[this.code] = this.hz;
    this.node.dataset.code = this.code;
    this.node.style.backgroundColor = color;
    const noteText = new Component({
      tag: "p",
      className: "noteText",
      text: note
    });
    const editBtn = new Button({
      purpose: "edit",
      keyData: this
    });
    this.append(noteText);
    this.append(editBtn);
    this.addListener("click", () => {
      playNote(hz);
      this.toggleClass("active");
      setTimeout(() => {
        this.toggleClass("active");
      }, 300);
    });
    document.addEventListener("keydown", (event) => {
      this.node.dataset.code = this.code;
      const isPopupOpen = popup.node.classList.contains("show");
      if (isPopupOpen) return;
      if (event.code === this.code && !event.repeat) {
        playNote(hz);
        this.toggleClass("active");
        setTimeout(() => {
          this.toggleClass("active");
        }, 300);
      }
    });
  }
}
class Xylophone extends Component {
  constructor() {
    super({
      className: "xylophone__wrapper"
    });
    XylophoneKeys.forEach((options) => {
      let node = new XylophoneKey(options);
      this.append(node);
    });
  }
}
class Input extends Component {
  constructor({ type = "text" }) {
    super({
      className: "form-container"
    });
    const input2 = new Component({ tag: "input", className: "input" });
    const submit = new Button({ purpose: "submit", text: "play", className: ["submit"], keyData: input2 });
    input2.setAttribute("type", type);
    input2.setAttribute("maxlength", "14");
    this.appendChildren([input2, submit]);
    this.addListener("beforeinput", (event) => {
      const key = event.data.toUpperCase();
      if (usedKeys[`Key${key}`]) {
        return;
      } else {
        event.preventDefault();
      }
    });
  }
}
const container = new Component({ className: "container" });
document.body.append(container.node);
const title = new Component({ tag: "h1", text: "Virtual Xylophone" });
const mainGif = new Component({ tag: "img", className: "gif" });
mainGif.setAttribute("src", "./gif/main.gif");
const popup = new Popup({ text: "🎹 Press a letter key, then Enter to confirm 🎶" });
const xylophone = new Xylophone();
const input = new Input({});
container.appendChildren([title, mainGif, input, xylophone, popup]);
//# sourceMappingURL=index-DeppcUGk.js.map
