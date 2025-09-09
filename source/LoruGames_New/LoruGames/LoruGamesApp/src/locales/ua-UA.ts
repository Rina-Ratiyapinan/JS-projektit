import component from './ua-UA/component';
import globalHeader from './ua-UA/globalHeader';
import menu from './ua-UA/menu';
import games from './ua-UA/games';
import pwa from './ua-UA/pwa';
import settingDrawer from './en-US/settingDrawer';
import settings from './ua-UA/settings';
import faq from './ua-UA/faq';
import pdf from './ua-UA/pdf';
import landing from './ua-UA/landing';

export default {
  'navBar.lang': 'Мови',
  'layout.user.link.help': 'Довідка',
  'layout.user.link.privacy': 'Конфіденційність', // Tietosuoja ja yksityisyys
  'layout.user.link.terms': 'Терміни',
  'app.preview.down.block': 'Завантажте цю сторінку у свій локальний проект',

  'app.welcome.link.fetch-blocks': 'Отримати весь блок',
  'app.welcome.link.block-list': 'Швидко створюйте стандартні сторінки на основі \"Block\" розробки',
  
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
