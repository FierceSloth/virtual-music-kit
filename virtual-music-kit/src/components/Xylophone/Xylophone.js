import Component from '../../utils/component';

class XylophoneKey extends Component {
  constructor({ note, className = [], color }) {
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

    //! Todo: Event Listener
  }
}

export default class Xylophone extends Component {
  constructor() {
    super({
      className: 'xylophone__wrapper',
    });

    const XylophoneKeys = [
      { note: 'Q', className: ['key--red'], color: 'red' },
      { note: 'W', className: ['key--orange'], color: 'orange' },
      { note: 'E', className: ['key--yellow'], color: 'yellow' },
      { note: 'R', className: ['key--green'], color: 'green' },
      { note: 'T', className: ['key--lightblue'], color: 'lightblue' },
      { note: 'Y', className: ['key--blue'], color: 'blue' },
      { note: 'U', className: ['key--blueviolet'], color: 'blueviolet' },
    ];

    XylophoneKeys.forEach((options) => {
      let node = new XylophoneKey(options);
      this.append(node);
    });
  }
}
