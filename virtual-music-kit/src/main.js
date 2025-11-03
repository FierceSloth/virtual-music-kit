import './styles/style.scss';

import Component from './utils/component';
import Xylophone from './components/Xylophone/Xylophone';
import Popup from './components/Popup/popup';
import Input from './components/Inputs/Input';

// ================= Container =================

const container = new Component({ className: 'container' });
document.body.append(container.node);

// ==================== h1 =====================

const title = new Component({ tag: 'h1', text: 'Virtual Xylophone' });

// =================== GIF =====================

const mainGif = new Component({ tag: 'img', className: 'gif' });
mainGif.setAttribute('src', '/gif/main.gif');

// ================== Input ====================

const input = new Input({});

// ================ Xylophone ==================

const xylophone = new Xylophone();

// ================= PopUp =====================

export const popup = new Popup({text: '🎹 Press a letter key, then Enter to confirm 🎶'});

container.appendChildren([title, mainGif, input, xylophone, popup]);
