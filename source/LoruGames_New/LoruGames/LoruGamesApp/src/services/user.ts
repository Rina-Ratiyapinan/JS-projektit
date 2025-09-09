import request from '@/utils/request';

export async function query(): Promise<any> {
  return request('/api/users');
}

export async function queryCurrent(): Promise<any> {
  return request('/api/currentUser');
}

export async function queryNotices(): Promise<any> {
  return request('/api/notices');
}

export async function setFeeling(emoji: string): Promise<unknown> {
  return request.post('/api/user/setFeeling', {
    data: {
      value: emoji,
    },
  });
}

export async function queryTeachers(): Promise<any> {
  return request('/api/users/teachers');
}
