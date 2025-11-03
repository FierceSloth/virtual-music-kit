import Component from '../../utils/component';
import { popup } from '../../main';
import { usedKeys } from '../Xylophone/Xylophone';

export default class Button extends Component {
  constructor({ purpose = 'edit', className = [], text = '', keyData }) {
    super({
      tag: 'button',
      className: ['button', ...className],
      text: text,
    });

    if (purpose === 'edit') {
      this.node.classList.add('edit');

      this.addListener('click', () => {
        popup.togglePopUp();

        const handleKey = (e) => {
          if (!e.code.startsWith('Key') || usedKeys.includes(e.code)) {
            // Todo: complete error ui design
          } else {
            const prevCode = keyData.code;
            usedKeys.splice(usedKeys.indexOf(prevCode), 1);
            usedKeys.push(e.code);
  
            keyData.code = e.code;
            // Todo: сделать коммит функциональности переназначения клавиш
  
            const newKeyText = e.code.replace('Key', '').toUpperCase();
            const noteText = keyData.node.querySelector('.noteText');
  
            if (noteText) noteText.textContent = newKeyText;
  
            popup.togglePopUp();
            document.removeEventListener('keydown', handleKey);
          }
        };

        document.addEventListener('keydown', handleKey, { once: true });
      });
    }
  }
}
