import component from './es-ES/component';
import globalHeader from './es-ES/globalHeader';
import menu from './es-ES/menu';
import games from './es-ES/games';
import pwa from './es-ES/pwa';
import settingDrawer from './es-ES/settingDrawer';
import settings from './es-ES/settings';
import faq from './es-ES/faq';
import pdf from './es-ES/pdf';
import landing from './es-ES/landing';

export default {
  'navBar.lang': 'Langua',
  'layout.user.link.help': 'Ayuda',
  'layout.user.link.privacy': 'Privacidad',
  'layout.user.link.terms': 'Términos',
  'app.preview.down.block': 'Download this page to your local project',
  ...globalHeader,
  ...menu,
  ...games,
  ...settingDrawer,
  ...settings,
  ...pwa,
  ...component,
  ...faq,
  ...pdf,
  ...landing,
};
