import Component from '../../utils/component';
import { usedKeys } from '../Xylophone/Xylophone';
import { playNote } from '../Xylophone/Xylophone';
import { popup } from '../../main';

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
          if (!e.code.startsWith('Key') || usedKeys[e.code]) {
            popup.toggleClass('error');
            setTimeout(() => {
              popup.toggleClass('error');
              document.addEventListener('keydown', handleKey, { once: true });
            }, 200);
          } else {
            delete usedKeys[keyData.code];
            usedKeys[e.code] = keyData.hz;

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

    if (purpose === 'submit') {
      const handle = () => {
        document.body.style.pointerEvents = 'none';
        const blockKeys = (e) => e.stopPropagation();
        document.addEventListener('keydown', blockKeys, true);
        document.querySelector('h1').textContent = 'Playing🎶';
        // block all interaction

        const keys = keyData.node.value.toUpperCase().split('');
        let index = 0;

        keys.forEach((letter) => {
          const hz = usedKeys[`Key${letter}`];
          if (!hz) return;

          const keyNode = document.querySelector(`[data-code="Key${letter}"]`);
          setTimeout(() => {
            keyNode.classList.add('active');
            setTimeout(() => keyNode.classList.remove('active'), 400);

            playNote(hz);
          }, index * 500);

          index += 1;
        });

        setTimeout(() => {
          document.body.style.pointerEvents = 'auto';
          document.removeEventListener('keydown', blockKeys, true);
          document.querySelector('h1').textContent = 'Virtual Xylophone';
        }, index * 500);
      };

      this.node.removeEventListener('click', handle);
      this.node.addEventListener('click', handle);
    }
  }
}
