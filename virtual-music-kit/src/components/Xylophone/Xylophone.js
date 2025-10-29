import Component from '../../utils/component';

export const XylophoneKeys = [
  { note: 'Q', className: ['key--red'], color: 'red', hz: 261.63, code: 'KeyQ' },
  { note: 'W', className: ['key--orange'], color: 'orange', hz: 293.66, code: 'KeyW' },
  { note: 'E', className: ['key--yellow'], color: 'yellow', hz: 329.63, code: 'KeyE' },
  { note: 'R', className: ['key--green'], color: 'green', hz: 349.23, code: 'KeyR' },
  { note: 'T', className: ['key--lightblue'], color: 'lightblue', hz: 392.0, code: 'KeyT' },
  { note: 'Y', className: ['key--blue'], color: 'blue', hz: 440.0, code: 'KeyY' },
  { note: 'U', className: ['key--blueviolet'], color: 'blueviolet', hz: 493.88, code: 'KeyU' },
];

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

  if (isEnd.value) {
    osc.start();
    osc.stop(audioCtx.currentTime + 0.6);
  }
}

class XylophoneKey extends Component {
  constructor({ note, className = [], color, hz, code }) {
    super({
      tag: 'button',
      className: ['key', ...className],
    });

    this.node.style.backgroundColor = color;

    const noteText = new Component({
      tag: 'p',
      className: 'noteText',
      text: note,
    });
    this.append(noteText);

    this.addListener('click', () => {
      playNote(hz);
      isEnd.value = false;
      this.toggleClass('active');

      setTimeout(() => {
        isEnd.value = true;
        this.toggleClass('active');
      }, 300);
    });

    document.addEventListener('keydown', (event) => {
      if (event.code === code && !event.repeat && isEnd.value) {
        playNote(hz);
        isEnd.value = false;
        this.toggleClass('active');

        setTimeout(() => {
          isEnd.value = true;
          this.toggleClass('active');
        }, 200);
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
