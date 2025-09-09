import request from 'umi-request';

export async function submitNewExercise(params: any) {
  return request('/api/exercises', {
    method: 'POST',
    data: params,
  });
}
