import component from './et-EE/component';
import globalHeader from './et-EE/globalHeader';
import menu from './et-EE/menu';
import games from './et-EE/games';
import pwa from './et-EE/pwa';
import settingDrawer from './et-EE/settingDrawer';
import settings from './et-EE/settings';
import faq from './et-EE/faq';
import pdf from './et-EE/pdf';
import landing from './et-EE/landing';

export default {
  'navBar.lang': 'Languages',
  'layout.user.link.help': 'Help',
  'layout.user.link.privacy': 'Privacy',
  'layout.user.link.terms': 'Terms',
  'app.preview.down.block': 'Download this page to your local project',
  'app.welcome.link.fetch-blocks': 'Get all block',
  'app.welcome.link.block-list': 'Quickly build standard, pages based on `block` development',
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
