import './styles/style.scss';

import Component from './utils/component';
import Xylophone from './components/Xylophone/Xylophone';

const container = new Component({ className: 'container' });
document.body.append(container.node);

const title = new Component({ tag: 'h1', text: 'Virtual Xylophone' });

const mainGif = new Component({ tag: 'img', className: 'gif' });
mainGif.setAttribute('src', '/gif/main.gif');

const xylophone = new Xylophone();

container.appendChildren([title, mainGif, xylophone]);
