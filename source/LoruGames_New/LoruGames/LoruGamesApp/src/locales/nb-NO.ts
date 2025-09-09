import component from './nb-NO/component';
import globalHeader from './nb-NO/globalHeader';
import menu from './nb-NO/menu';
import games from './nb-NO/games';
import pwa from './nb-NO/pwa';
import settingDrawer from './nb-NO/settingDrawer';
import settings from './nb-NO/settings';
import faq from './nb-NO/faq';
import pdf from './nb-NO/pdf';
import landing from './nb-NO/landing';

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
  ...landing
};
