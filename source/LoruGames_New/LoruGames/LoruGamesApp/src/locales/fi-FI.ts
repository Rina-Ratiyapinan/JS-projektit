import pwa from './en-US/pwa';
import settingDrawer from './en-US/settingDrawer';
import component from './fi-FI/component';
import emojiPicker from './fi-FI/emojiPicker';
import faq from './fi-FI/faq';
import games from './fi-FI/games';
import globalHeader from './fi-FI/globalHeader';
import landing from './fi-FI/landing';
import menu from './fi-FI/menu';
import pdf from './fi-FI/pdf';
import settings from './fi-FI/settings';

export default {
  'navBar.lang': 'Kielet',
  'layout.user.link.help': 'Tuki',
  'layout.user.link.privacy': 'Tietosuoja', // Tietosuoja ja yksityisyys
  'layout.user.link.terms': 'Palveluehdot',
  'app.preview.down.block': 'Lataa tämä sivu paikalliseen projektiisi',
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
  ...emojiPicker,
  shop: {
    title: 'Loru Kauppa',
    finland: {
      tab: 'Suomi',
      title: 'Suomessa käytä Kouluväylää ostaaksesi Loru Games -lisenssejä kouluille.',
      step1: 'Kirjaudu sisään Kouluväylään tunnuksillasi:',
      step2: 'Etsi Loru Games',
      step3: 'Valitse haluamasi lisenssien tyyppi ja määrä',
      step4: 'Osta lisenssi',
      imageAlt: 'Vaihe vaiheelta opas',
      homeschoolText:
        'Kotikoulutukseen tai muuhun freelance-työhön voit käyttää muut maat valintaa.',
    },
    global: {
      tab: 'Muut maat',
    },
  },
  component: {
    ...component,
    news: {
      'no-posts': 'Uutisia ei ole tällä hetkellä saatavilla.',
      'read-more': 'Lue lisää',
      dismiss: 'Hylkää',
    },
    premium: {
      'upgrade-button': 'Päivitä Premiumiin',
      'upgrade-message': 'Avataksesi tämän ominaisuuden',
      'games-deactivate-message': 'Jos haluat hallita pelejä, päivitä premiumiin.',
      'create-groups-limit':
        'Ilmaiskäyttöön kuuluu yksi ryhmä. Voit poistaa olemassa olevia ryhmiä tai:',
      modal: {
        'continue-free': 'Jatka ilmaisella tilillä',
      },
    },
  },
};
