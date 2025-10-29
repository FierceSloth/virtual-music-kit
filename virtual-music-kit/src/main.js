import './styles/style.scss';

import Component from './utils/component';
import Xylophone from './components/Xylophone/Xylophone';

const container = new Component({ className: 'container' });
document.body.append(container.node);

const mainGif = new Component({ tag: 'img', className: 'gif' });
mainGif.setAttribute('src', '/gif/main.gif');

const xylophone = new Xylophone();

container.appendChildren([mainGif, xylophone]);
