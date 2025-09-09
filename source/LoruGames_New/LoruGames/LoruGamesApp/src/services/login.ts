import request from '@/utils/request';

export interface LoginParamsType {
  tokenId: string;
  email: string;
  password: string;
  mobile: string;
  captcha: string;
}
//# INFO TEMP SECURITY not intended for production use
export async function tempAccountLogin(params: LoginParamsType) {
  return request('/api/users/login', {
    method: 'POST',
    data: { user: params },
  });
}

export async function tempAccountRegister(params: LoginParamsType) {
  return request('/api/users', {
    method: 'POST',
    data: { user: params },
  });
}

export async function googleAccountLogin(params: LoginParamsType) {
  console.log(params);
  return request('/api/auth/google', {
    method: 'POST',
    data: { tokenId: params.tokenId },
  });
}

export async function microsoftAccountLogin(params: LoginParamsType) {
  console.log('params:', params);
  return request('/api/auth/microsoft', {
    method: 'GET',
    data: {},
  });
}

export async function mpassidAccountLogin(params: LoginParamsType) {
  return request('/api/mpassidtokensignin', {
    method: 'POST',
    data: { tokenId: params.tokenId },
  });
}

export async function getFakeCaptcha(mobile: string) {
  return request(`/api/login/captcha?mobile=${mobile}`);
}
