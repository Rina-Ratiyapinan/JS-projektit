import request from 'umi-request';
import { ExerciseDataType } from '../../globalDataTypes';

export async function queryExercises(params) {
  return request('/api/exercises', {
    data: params,
  });
}
