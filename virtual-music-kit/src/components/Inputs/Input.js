import Component from '../../utils/component';

export default class Input extends Component {
  constructor({ className, type = 'text' }) {
    super({
      tag: 'input',
      className: ['input', ...className],
    });

    this.setAttribute('type', type);
  }
}
