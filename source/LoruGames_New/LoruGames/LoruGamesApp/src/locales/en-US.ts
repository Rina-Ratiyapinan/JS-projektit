import component from './en-US/component';
import emojiPicker from './en-US/emojiPicker';
import faq from './en-US/faq';
import games from './en-US/games';
import globalHeader from './en-US/globalHeader';
import landing from './en-US/landing';
import menu from './en-US/menu';
import pdf from './en-US/pdf';
import pwa from './en-US/pwa';
import settingDrawer from './en-US/settingDrawer';
import settings from './en-US/settings';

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
  ...emojiPicker,
  shop: {
    title: 'Loru Shop',
    finland: {
      tab: 'Finland',
      title: 'In Finland, use Kouluväylä to buy Loru Games licenses for schools.',
      step1: 'Log in to Kouluväylä with your credentials',
      step2: 'Search for Loru Games',
      step3: 'Choose the type and amount of licenses you want to buy',
      step4: 'Complete the purchase',
      imageAlt: 'Step by Step Guide',
      homeschoolText: 'For homeschooling or other freelance work you can use our Global shop.',
    },
    global: {
      tab: 'Global',
    },
  },
  component: {
    ...component,
    premium: {
      'upgrade-button': 'Upgrade to Premium',
      'upgrade-message': 'To unlock this feature',
      'games-deactivate-message': 'To deactivate games, please upgrade to premium.',
      'create-groups-limit':
        'You have reached the free group limit. To create more groups, you can either delete existing ones or:',
      modal: {
        'continue-free': 'Continue with free account',
      },
    },
    news: {
      'no-posts': 'No news posts available at the moment.',
      'read-more': 'Read More',
      dismiss: 'Dismiss',
    },
  },
};
