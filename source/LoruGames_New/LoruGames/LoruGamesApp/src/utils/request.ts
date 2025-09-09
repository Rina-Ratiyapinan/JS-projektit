import { notification } from 'antd';
/**
 * request 网络请求工具 // EN: request network request tool
 * 更详细的 api 文档: https://github.com/umijs/umi-request
 */
import { extend } from 'umi-request';

import PremiumModalManager from './PremiumModalManager';

const codeMessage = {
  200: 'Success! Your request was processed correctly.',
  201: 'Great! Your data has been created/updated successfully.',
  202: 'Received! Your request is being processed.',
  204: 'All done! The data was deleted successfully.',
  400: 'Oops! Something went wrong with your request. Please check and try again.',
  401: 'Access denied. Please check your login credentials.',
  402: 'Premium subscription required to access this feature.',
  403: 'You don’t have permission to access this. Please contact your administrator if this is unexpected.',
  404: 'We couldn’t find what you were looking for. Please check the URL or go back to the homepage.',
  406: 'The format you requested is not available. Try a different format.',
  410: 'The resource you are looking for has been removed.',
  422: 'We couldn’t process your request due to validation errors.',
  500: 'Sorry, we’re experiencing technical issues. Please try again later.',
  502: 'Trouble connecting to the service. Please try again later.',
  503: 'Service temporarily unavailable. The server is overloaded or under maintenance. Please try again later.',
  504: 'Connection timed out. Please check your internet connection and try again.',
};

/**
 * Exception handler
 */
const errorHandler = (error: { response: Response }): Response => {
  const { response } = error;

  if (
    response &&
    response.status &&
    response.status !== 401 &&
    document.location.pathname.indexOf('login') === -1
  ) {
    const userMessage =
      codeMessage[response.status] ||
      response.statusText ||
      'An unexpected error occurred. Please try again later.';
    const { status, url } = response;

    // Special handling for 402 Payment Required - show premium modal
    if (status === 402) {
      const premiumModalManager = PremiumModalManager.getInstance();
      premiumModalManager.showPremiumModal();
    } else {
      // Use non-intrusive notification for other errors
      notification.error({
        message: `Error ${status}`,
        description: userMessage,
        duration: 5, // Auto-close after 5 seconds
      });
    }
  } else if (!response) {
    notification.error({
      description: 'Network issue detected. Unable to connect to the server.',
      message: 'Network Error',
      duration: 5,
    });
  }
  return response;
};

/**
 * 配置request请求时的默认参数 // EN: Configure the default parameters for the request
 */
// const genAuthHeader = () => {
//   let token = this.lorujwt || localStorage.getItem('loru-jwt') || 'none';
//   if (token !== 'null') {
//     token = `Bearer ${token}`;
//     return  { authorization: token } ;
//   }
//   return {};
// };

const request = extend({
  errorHandler, // 默认错误处理
  credentials: 'include', // TODO Tuodaanko oletuspyyntö evästeet
  // headers: { authorization: `Bearer ${localStorage.getItem('loru-jwt') || 'none'}` },
});

// request.interceptors.response.use((response, options) => {
//   response.headers.append('authorization', `Bearer ${localStorage.getItem('loru-jwt') || 'none'}`);
//   return response;
// });

request.interceptors.request.use((url, options) => {
  // if (url.indexOf('loru') + url.indexOf('localhost') > -2)
  //# TODO IMPORTANT sometimes seems to cause errors on the backend
  options.headers = {
    ...options.headers,
    authorization: localStorage.getItem('loru-jwt')
      ? `Bearer ${localStorage.getItem('loru-jwt')}`
      : '',
  };

  return {
    // url: `${url}&interceptors=yes`,
    options: {
      ...options,
      // interceptors: true,
    },
  };
});

export async function setWebConfig(key: string, value: string): Promise<any> {
  return request('/api/user/setWebconfig', {
    method: 'POST',
    data: {
      key,
      value,
      timestamp: Date.now(),
    },
  });
}

export default request;
