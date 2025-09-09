import component from './sv-SV/component';
import globalHeader from './sv-SV/globalHeader';
import menu from './sv-SV/menu';
import games from './sv-SV/games';
import pwa from './sv-SV/pwa';
import settingDrawer from './en-US/settingDrawer';
import settings from './sv-SV/settings';
import faq from './sv-SV/faq';
import pdf from './en-US/pdf';
import landing from './sv-SV/landing';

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
