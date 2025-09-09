import { queryCurrent } from '@/services/user';
import type { Settings as ProSettings } from '@ant-design/pro-layout';
import { defineApp, history } from 'umi';
import defaultSettings from '../config/defaultSettings';
import NoAccessPage from './pages/403';
import NoFoundPage from './pages/404';
import i18n from './utils/i18n'; //translation

i18n(window.navigator.language.split('-')[0]); //fi-FI -> fi

//kaiken alkupiste kai
export async function getInitialState(): Promise<{
  currentUser?: API.CurrentUser;
  settings?: ProSettings;
}> {
  // If it is a login page, do not execute
  if (
    history.location.pathname !== '/user/login' ||
    history.location.pathname !== '/user/alt-login' ||
    history.location.pathname !== '/kontti'
  ) {
    try {
      const currentUser = await queryCurrent();
      // console.log('app.tsx currentuser: ', currentUser);
      return {
        currentUser,
        settings: defaultSettings,
      };
    } catch (error) {
      history.push('/user/login');
    }
  }
  return {
    settings: defaultSettings,
  };
}

export default defineApp({
  layout: () => {
    return {
      title: 'Loru Games',
      // layout: false,
      pure: true, //näyttää toisen sivumenun vasemmalla ilman tätä
      // 403
      unAccessible: <NoAccessPage />,
      // 404
      noFound: <NoFoundPage />,
    };
  },
});

// or
// import { RuntimeConfig } from 'umi';
// export const layout: RuntimeConfig['layout'] = () => {
//   return {
//     title: 'umi',
//   };
// };

// export const request: RequestConfig = {
//   timeout: 1000,
//   errorConfig: {},
//   middlewares: [],
//   requestInterceptors: [],
//   responseInterceptors: [],
//   errorHandler: (error: { response: Response }): Response => {
//     const { response } = error;
//     //# TEMP INFO inforamtive notifications with status messages disabled
//     console.log(response);
//     if (
//       response &&
//       response.status &&
//       response.status !== 401 &&
//       document.location.pathname.indexOf('login') === -1
//     ) {
//       //&& document.location.host.split(':')[0]==='localhost'
//       const errorText = codeMessage[response.status] || response.statusText;
//       const { status, url } = response;

//       notification.error({
//         message: `Request error ${status}: ${url}`,
//         description: errorText,
//       });
//     } else if (!response) {
//       notification.error({
//         description: 'An exception occurred on the network, unable to connect to the server',
//         message: 'Network exception',
//       });
//     }
//     return response;
//   },
// };
