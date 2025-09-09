// INFO
// this file was intended for temp global methods
// url/:page/  =>  match.params.page

window.fix = {
  gamesPass: false,
  tosAccepted: 'tosAcceptedV2',
  dpaAccepted: 'dpaAcceptedV1',
};

import React from 'react';

window.React = React;

window.isMobile = window.innerWidth < 756;
window.addEventListener('resize', () => (window.isMobile = window.innerWidth < 756));
window.supportedLanguages = [
  'en-US',
  'fi-FI',
  'ua-UA',
  'es-ES',
  'sv-SV',
  'de-DE',
  'nb-NO',
  'et-EE',
  'it-IT',
];

window.colors = {
  pink: '#CDC5EF',
  blue: '#1677FF',
  teal: '#00BEBC', // '#1AC1EE',
  light: '#FEF6DF',
  darkGrey: '#171717',
  white: '#FCFBFB',

  orange: '#F49F08',
  yellow: '#FFF800',
  grey: '#696969',
  dark: '#000000',
  green: 'rgb(205, 255, 3)',

  transparent: '#0000',

  backgroundColor: '#00BEBC',
  portalBackgroundColor: '#F0F2F5',

  inactive: 'rgba(255, 255, 255, 0.65)',
  active: 'rgb(255, 255, 255)',
  warning: 'rgb(255, 0, 115)',

  pinkDark: '#9D95EF',
  tealDark: '#009E9C',
};
//14544C
window.utils = {
  isDemoOverride: false,
  isDemoPage: () => {
    return window.utils.isDemoOverride || window.location.pathname.indexOf('games-demo') > -1;
  },
  isPlayOverride: false,
  isPlayPage: () => {
    return window.utils.isPlayOverride || window.location.pathname.indexOf('play') > -1;
  },
  findProperLanguage: (lang) => {
    let found = window.supportedLanguages.find((l) => l === lang);
    if (!found) found = window.supportedLanguages.find((l) => l.indexOf(lang) > -1);
    return found || 'en-US';
  },
  groupId: '',
};

window.urls = {
  storagePDF: 'https://loruplay.storage.googleapis.com/pdf/',
  storageGames: 'https://loruplay.storage.googleapis.com/games/',
};

window.deepClone = (obj: any) => JSON.parse(JSON.stringify(obj));

window.tosAccepted = () => {
  return localStorage.getItem(window.fix.tosAccepted) === 'true';
};

window.dpaAccepted = () => {
  return localStorage.getItem(window.fix.dpaAccepted) === 'true';
};

window.document.body.style.backgroundColor = window.colors.teal;
window.document.body.style.backgroundImage = 'public/logo.svg';

//WARNING unreliable
window.adjustColorSaturation = (col, amt) =>
  '#' + (+('0x' + col.substring(1, 8)) + amt * 0x010101).toString(16).padStart(6, 0);

const styles = [
  'background: linear-gradient(#D33106, #571402)',
  'border: 1px solid #3E0E02',
  'color: white',
  'display: block',
  'text-shadow: 0 1px 0 rgba(0, 0, 0, 0.3)',
  'box-shadow: 0 1px 0 rgba(255, 255, 255, 0.4) inset, 0 5px 3px -5px rgba(0, 0, 0, 0.5), 0 -13px 5px -10px rgba(255, 255, 255, 0.4) inset',
  'line-height: 40px',
  'text-align: center',
  'font-weight: bold',
].join(';');

window.log = (text: string) => console.log(`%c ${text}`, styles);
window.json = (text: string) => console.log(JSON.stringify(text));

window.locales = {};

// window.locales.table = {
//   filterConfirm: <FormattedMessage id="component.lorug.settings.accept" />,
//   filterReset: <FormattedMessage id="component.lorug.settings.selection.reset" />,
//   emptyText: <FormattedMessage id="component.lorug.settings.empty" />,
//   triggerDesc: <FormattedMessage id="component.lorug.utils.descending" />,
//   triggerAsc: <FormattedMessage id="component.lorug.utils.ascending" />,
//   cancelSort: <FormattedMessage id="component.lorug.utils.restore" />,
// };

// decodeURI(document.location.href.split('#')[1]) ?? ''
