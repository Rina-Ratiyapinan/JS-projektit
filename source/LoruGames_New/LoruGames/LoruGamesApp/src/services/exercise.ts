import request from '@/utils/request';
import type { ExerciseDataType } from '@/globalDataTypes';

export async function queryExercise(params: ExerciseDataType) {
  return request(`/api/exercises/${params.slug}`, {
    // params,
  });
}

export async function favoriteExercise(params: ExerciseDataType) {
  return request(`/api/exercises/${params.slug}/favorite`, {
    // params,
    method: 'POST',
  });
}

export async function unfavoriteExercise(params: ExerciseDataType) {
  return request(`/api/exercises/${params.slug}/favorite`, {
    // params,
    method: 'DELETE',
  });
}

/**
 * ## Marks exercise as deleted
 * @param slug Exercise slug
 * @returns true if success
 */
export async function deleteExercise(slug: ExerciseDataType['slug']): Promise<boolean> {
    const result = await request.delete(`/api/exercises/${slug}`);
    if (result === 'ok') {
      return true;
    }
    return false;
}