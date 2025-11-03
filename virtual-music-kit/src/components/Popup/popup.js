import Component from '../../utils/component';

export default class Popup extends Component {
  constructor({text = ''}) {
    super({
      className: 'popup-overlay',
      text: '',
    });

    const mainText = new Component({
      className: ['popup-text', 'popup-title'],
      text: text,
    });
    const textKey = new Component({
      className: ['popup-text', 'popup-key'],
      text: '...',
    });

    this.appendChildren([mainText, textKey]);
  }

  togglePopUp() {
    this.toggleClass('show');
  }
}
