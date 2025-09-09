// https://umijs.org/config/
import { defineConfig } from 'umi';

import defaultSettings from './defaultSettings';
import proxy from './proxy';

const { REACT_APP_ENV } = process.env;
export default defineConfig({
  define: {
    REACT_APP_ENV: REACT_APP_ENV || false,
  },
  esbuildMinifyIIFE: true,
  hash: true,
  plugins: [
    '@umijs/plugins/dist/antd',
    '@umijs/plugins/dist/locale',
    '@umijs/plugins/dist/dva',
    '@umijs/plugins/dist/initial-state', //näiden järjestyksellä on ilmeisesti väliä ja noiden tyhjien {} tuossa alempana
    '@umijs/plugins/dist/model',
    '@umijs/plugins/dist/access',
    '@umijs/plugins/dist/layout',
  ],

  antd: {},
  // history: { type: 'hash' }, // default type is browser
  dva: {
    //hmr: true,
  },
  initialState: {},
  model: {},
  access: {},
  layout: {},
  locale: {
    // default zh-CN
    default: 'en-US',
    // default: 'fi-FI',
    // default true, when it is true, will use `navigator.language` overwrite default
    antd: true,
    baseNavigator: true,
  },
  // dynamicImport: {
  //   loading: '@/components/PageLoading/index',
  // },
  targets: {
    //ie: 11,
  },
  // clientLoader: {},
  // umi routes: https://umijs.org/docs/routing
  routes: [
    // {
    //   path: 'user-view/:page', // TEMP email
    //   hideInMenu: true,
    //   name: 'Käyttäjän Näkymä',
    //   component: './UserView',
    // },
    { path: '/', hideInMenu: true, name: 'Loru Games', redirect: '/about' },
    { path: '/ToS', hideInMenu: true, name: 'Loru Games', component: './TermsOfService' },
    { path: '/privacy', hideInMenu: true, name: 'Loru Games', component: './Privacy' },
    { path: '/us-privacy', hideInMenu: true, name: 'Loru Games', component: './USPrivacy' },
    { path: '/terms', hideInMenu: true, name: 'Loru Games', component: './Terms' },
    { path: '/DPA', hideInMenu: true, name: 'Loru Games', component: './DPA' },

    { path: 'games-demo', hideInMenu: true, name: 'Pelit', component: './Demo' },
    { path: 'games-demo/:page', hideInMenu: true, name: 'Pelaa', component: './Games/Game' },
    { path: 'play', hideInMenu: true, name: 'Pelit', component: './Games/Games' },
    { path: 'play/:page', hideInMenu: true, name: 'Pelaa', component: './Games/Game' },

    { path: '/shop', hideInMenu: true, name: 'Loru Shop', component: './LoruShop' },
    { path: 'try', hideInMenu: true, name: 'Kokeile', redirect: '/play?groupCode=6s1cgl' },

    { path: 'kontti', hideInMenu: true, name: 'Kokeile', component: './HelsinkiKontti2023' },

    /* { path: 'play', hideInMenu: true, name: 'Pelit', component: './Games' },
    { path: 'play/:page', hideInMenu: true, name: 'Pelaa', component: './Game' }, */
    // { path: 'dpr', hideInMenu: true, name: 'DPR', component: './DPR' },
    {
      path: 'user-view', // TEMP email
      hideInMenu: true,
      name: 'Käyttäjän näkymä',
      component: './UserViewModal',
    },

    {
      path: '/',
      hideInMenu: false,
      component: '../layouts/GlobalWrapper', //i18n-käännös, googleprovider, initialState yms.  otetaan täällä käyttöön
      routes: [
        {
          path: '/user',
          component: '../layouts/UserLayout',
          routes: [
            {
              name: 'login',
              path: '/user/login',
              component: './user/login',
            },
            {
              name: 'login',
              path: '/user/alt-login',
              component: './user/login/altLogin',
            },
            {
              //path: '/user/*',
              component: './404',
            },
          ],
        },
        /* { path: 'play', hideInMenu: true, name: 'Pelit', component: './Games' },
        { path: 'play/:page', hideInMenu: true, name: 'Pelaa', component: './Game' }, */
        {
          path: '/portal',
          component: '../layouts/SecurityLayout',
          hideInMenu: true,
          routes: [
            {
              path: '',
              component: '../layouts/BasicLayout', //prolayout tässä haarassa käytössä
              routes: [
                {
                  path: '',
                  hideInMenu: true,
                  redirect: 'exercise-browser',
                },
                {
                  path: 'exercises/:page',
                  hideInMenu: true,
                  name: 'lorug.question.set',
                  component: './CreateNewExercise',
                },
                {
                  path: 'games',
                  hideInMenu: false,
                  name: 'lorug.games',
                  icon: 'PlaySquareOutlined',
                },
                {
                  path: '/portal/student-management',
                  hideInMenu: false,
                  name: 'lorug.accountmanagement',
                  icon: 'crown',
                  component: './StudentManagement',
                  access: 'controller',
                },
                {
                  path: '/portal/admin/panel',
                  hideInMenu: false,
                  name: 'admin',
                  icon: 'crown',
                  component: './Admin',
                  access: 'admin',
                },
                {
                  path: '/portal/:page/join',
                  hideInMenu: true,
                  name: 'lorug.license-title',
                  component: './LicenseJoin',
                },
                {
                  name: 'lorug.exercise.create',
                  icon: 'PlusOutlined',
                  path: '/portal/create-new-exercise',
                  component: './CreateNewExercise',
                },
                {
                  name: 'lorug.exercise.search',
                  icon: 'search',
                  path: '/portal/exercise-browser',
                  component: './ExerciseBrowser',
                },
                {
                  name: 'lorug.exercise.mine',
                  icon: 'folder',
                  path: '/portal/group-exercises',
                  component: './GroupExercises',
                },
                {
                  name: 'lorug.exercise.groups',
                  icon: 'TeamOutlined',
                  path: '/portal/groups-management',
                  component: './GroupsManagement',
                },
                {
                  name: 'lorug.news',
                  icon: 'BellOutlined',
                  path: '/portal/news',
                  component: './News',
                },
                {
                  hideInMenu: true,
                  name: 'lorug.exercise.groupView', //'Ryhmänäkymä'
                  icon: 'TeamOutlined',
                  path: 'group-view/:page',
                  component: './GroupView',
                },
                {
                  name: 'Pricing',
                  authority: ['admin'],
                  path: 'pricing',
                  hideInMenu: true,
                  component: './Pricing',
                },
                {
                  name: 'Payment Result',
                  path: 'plan',
                  hideInMenu: true,
                  component: './AfterPayment',
                },
                {
                  name: 'Customer Portal',
                  path: 'customer',
                  hideInMenu: true,
                  component: './OpenCustomerPortal',
                },
                {
                  name: 'home',
                  path: 'about',
                  hideInMenu: false,
                  icon: 'InfoCircleOutlined',
                  redirect: '/about',
                },

                {
                  component: './404',
                },
              ],
            },
            {
              //path: '/portal/*',
              component: './404',
            },
          ],
        },
        {
          path: '/',
          component: '../layouts/SecurityLayout', //<Menu> tästä alaspäin käytössä
          routes: [
            { path: '/', hideInMenu: true, name: 'Loru Games', component: './Index' },
            {
              path: '/inprogress',
              hideInMenu: true,
              name: 'Työn Alla',
              component: './InProgress',
            },

            { path: 'games/:page', hideInMenu: true, name: 'Pelaa', component: './Games/Game' },
            {
              path: '/',
              component: '../layouts/GamesLayout',
              routes: [
                { path: 'games', hideInMenu: true, name: 'Pelit', component: './Games/Games' },
                {
                  path: 'games/test-js-game',
                  hideInMenu: true,
                  name: 'test-site',
                  component: './Games/JsGameContainer/TestJsGamePage',
                },
                {
                  path: 'groups/:page/join',
                  hideInMenu: true,
                  name: 'Liity ryhmään',
                  component: './GroupJoin',
                },

                {
                  component: './404', //INFO This one gets triggered, and the one for the portal, others not *dc edit* this one doesn't trigger others do
                },
              ],
            },
            {
              name: 'Sivua ei löydy',
              component: './InProgress',
            },
            {
              component: './404',
            },
          ],
        },
        {
          path: '/',
          component: '../layouts/LandingLayout', //<Menu> tästä alaspäin käytössä
          routes: [
            {
              path: '/',
              component: '../layouts/GamesLayout',
              routes: [
                { path: '/about', hideInMenu: true, component: './About' },
                { path: '/code', hideInMenu: true, name: 'Loru Games', component: './Code' },

                {
                  component: './404', //INFO This one gets triggered, and the one for the portal, others not *dc edit* this one doesn't trigger others do
                },
              ],
            },
          ],
        },
        {
          path: '/*',
          component: './404',
        },
      ],
    },
  ],
  // Theme for antd: https://ant.design/docs/react/customize-theme-cn
  theme: {
    // ...darkTheme,
    'primary-color': defaultSettings.primaryColor,
    // 'font-size-base': '16px',
    // 'font-size-sm': '12px',
    // 'badge-font-size': '12px',
    // 'btn-font-size-lg': '@font-size-base',
    'menu-dark-bg': '#0A5183',
    // 'menu-dark-submenu-bg': '#0B4173',
    'layout-sider-background': '#0A5183',
    // 'layout-body-background': defaultSettings.primaryColor,
    // 'modal-header-bg': '#0A5183',
    //'font-family': 'Helvetica',
    // "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial,  'Noto Sans', sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol',  'Noto Color Emoji'",
  },
  // @ts-ignore
  title: false,
  ignoreMomentLocale: true,
  favicons: ['/icons/icon-128x128.png'],
  // Load cookie blocker script before any other scripts
  headScripts: [{ src: '/cookie-blocker.js' }],
  proxy: proxy[REACT_APP_ENV || 'dev'],
  manifest: {
    basePath: '/',
  },
  // base: '/portal',
  // exportStatic: {},
  // publicPath: 'portal/',

  // chainWebpack(config, { webpack }) {
  //   config.output.path(__dirname +'/notdistlol');
  // },

  outputPath: '../lorubackend/public',
});
