import Component from '../../utils/component';
import Button from '../Button/button';
import { popup } from '../../main';

const XylophoneKeys = [
  { note: 'Q', className: ['key--1'], color: 'red', hz: 261.63, code: 'KeyQ' },
  { note: 'W', className: ['key--2'], color: 'orange', hz: 293.66, code: 'KeyW' },
  { note: 'E', className: ['key--3'], color: 'yellow', hz: 329.63, code: 'KeyE' },
  { note: 'R', className: ['key--4'], color: 'green', hz: 349.23, code: 'KeyR' },
  { note: 'T', className: ['key--5'], color: 'lightblue', hz: 392.0, code: 'KeyT' },
  { note: 'Y', className: ['key--6'], color: 'blue', hz: 440.0, code: 'KeyY' },
  { note: 'U', className: ['key--7'], color: 'blueviolet', hz: 493.88, code: 'KeyU' },
];

let usedKeys = {};

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
let isEnd = { value: true };

function playNote(hz) {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = 'sine';
  osc.frequency.value = hz;

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.6);

  osc.start();
  osc.stop(audioCtx.currentTime + 0.6);
}

class XylophoneKey extends Component {
  constructor({ note, className = [], color, hz, code }) {
    super({
      tag: 'button',
      className: ['key', ...className],
    });

    this.code = code;
    this.hz = hz;
    usedKeys[this.code] = this.hz;
    this.node.dataset.code = this.code;

    this.node.style.backgroundColor = color;

    const noteText = new Component({
      tag: 'p',
      className: 'noteText',
      text: note,
    });
    const editBtn = new Button({
      purpose: 'edit',
      keyData: this,
    });

    this.append(noteText);
    this.append(editBtn);

    this.addListener('click', () => {
      if (isEnd.value) {
        playNote(hz);
        isEnd.value = false;
        this.toggleClass('active');

        setTimeout(() => {
          isEnd.value = true;
          this.toggleClass('active');
        }, 300);
      }
    });

    document.addEventListener('keydown', (event) => {
      this.node.dataset.code = this.code;

      const isPopupOpen = popup.node.classList.contains('show');
      if (isPopupOpen) return;

      if (event.code === this.code && !event.repeat && isEnd.value) {
        playNote(hz);
        isEnd.value = false;
        this.toggleClass('active');

        setTimeout(() => {
          isEnd.value = true;
          this.toggleClass('active');
        }, 300);
      }
    });
  }
}

class Xylophone extends Component {
  constructor() {
    super({
      className: 'xylophone__wrapper',
    });

    XylophoneKeys.forEach((options) => {
      let node = new XylophoneKey(options);
      this.append(node);
    });
  }
}

export default Xylophone;
export { usedKeys };
export { playNote };
