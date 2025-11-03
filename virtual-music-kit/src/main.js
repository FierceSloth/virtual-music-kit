import './styles/style.scss';

import Component from './utils/component';
import Xylophone from './components/Xylophone/Xylophone';
import Popup from './components/Popup/popup';

// ================= Container =================

const container = new Component({ className: 'container' });
document.body.append(container.node);

// ==================== h1 =====================

const title = new Component({ tag: 'h1', text: 'Virtual Xylophone' });

// =================== GIF =====================

const mainGif = new Component({ tag: 'img', className: 'gif' });
mainGif.setAttribute('src', '/gif/main.gif');

// ================ Xylophone ==================

const xylophone = new Xylophone();

// ================= PopUp =====================

export const popup = new Popup({text: 'Press any key'});

container.appendChildren([title, mainGif, xylophone, popup]);
