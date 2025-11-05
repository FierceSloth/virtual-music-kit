import Component from '../../utils/component';
import { usedKeys } from '../Xylophone/Xylophone';
import Button from '../Button/button';

export default class Input extends Component {
  constructor({ type = 'text' }) {
    super({
      className: 'form-container',
    });

    const input = new Component({ tag: 'input', className: 'input' });
    const submit = new Button({ purpose: 'submit', text: 'play', className: ['submit'], keyData: input });
    input.setAttribute('type', type);
    input.setAttribute('maxlength', '14');

    this.appendChildren([input, submit]);
    this.addListener('beforeinput', (event) => {
      const key = event.data.toUpperCase();
      if (usedKeys[`Key${key}`]) {
        return;
      } else {
        event.preventDefault();
      }
    });
  }
}
