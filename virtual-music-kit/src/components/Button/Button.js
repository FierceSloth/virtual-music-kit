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
        this.node.blur();
        popup.togglePopUp();
        const popupKey = document.querySelector('.popup-key');
        popupKey.textContent = keyData.code.replace('Key', '').toUpperCase();

        const handleKey = (e) => {
          if (!e.code.startsWith('Key') || usedKeys.includes(e.code)) {
            popup.toggleClass('error');
            setTimeout(() => {
              popup.toggleClass('error');
              document.addEventListener('keydown', handleKey, { once: true });
            }, 200);
          } else {
            const prevCode = keyData.code;
            usedKeys.splice(usedKeys.indexOf(prevCode), 1);
            usedKeys.push(e.code);

            keyData.code = e.code;

            const newKeyText = e.code.replace('Key', '').toUpperCase();
            const noteText = keyData.node.querySelector('.noteText');
            popupKey.textContent = newKeyText;

            document.addEventListener(
              'keydown',
              (event) => {
                if (event.code === 'Enter') {
                  noteText.textContent = newKeyText;
                  popup.togglePopUp();
                  document.removeEventListener('keydown', handleKey);
                }
              },
              { once: true }
            );
          }
        };

        document.removeEventListener('keydown', handleKey);
        document.addEventListener('keydown', handleKey, { once: true });
      });
    }
  }
}
