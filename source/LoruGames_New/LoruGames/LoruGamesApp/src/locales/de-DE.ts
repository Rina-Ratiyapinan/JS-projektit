import component from './de-DE/component';
import globalHeader from './de-DE/globalHeader';
import menu from './de-DE/menu';
import games from './de-DE/games';
import pwa from './de-DE/pwa';
import settingDrawer from './de-DE/settingDrawer';
import settings from './de-DE/settings';
import faq from './de-DE/faq';
import pdf from './de-DE/pdf';
import landing from './de-DE/landing'

export default {
  "navBar.lang": "Sprachen",
   "layout.user.link.help": "Hilfe",
   "layout.user.link.privacy": "Privatsphäre",
   "layout.user.link.terms": "Bedingungen",
   "app.preview.down.block": "Laden Sie diese Seite in Ihr lokales Projekt herunter",
   "app.welcome.link.fetch-blocks": "Holen Sie sich den ganzen Block",
   "app.welcome.link.block-list": "Bauen Sie schnell Standardseiten auf, die auf der \"Block\" -Entwicklung basieren",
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
