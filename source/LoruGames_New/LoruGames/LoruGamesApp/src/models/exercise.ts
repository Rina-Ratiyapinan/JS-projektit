import type { ExerciseDataType } from '@/globalDataTypes';
import { favoriteExercise, queryExercise, unfavoriteExercise } from '@/services/exercise';
import { message } from 'antd';
import type { Effect, Reducer } from 'umi';

export interface StateType {
  item: ExerciseDataType;
  isFavorited: boolean;
}

export interface ExercisePreviewData {
  namespace: string;
  state: any;
  effects: {
    fetch: Effect;
    favorite: Effect;
    unfavorite: Effect;
  };
  reducers: {
    queryItem: Reducer<StateType>;
    toggleFavoritedStatus: Reducer<StateType>;
  };
}

const Model: ExercisePreviewData = {
  namespace: 'selectedExercise',

  state: { item: null, isFavorited: false },

  effects: {
    *fetch({ payload }, { call, put }) {
      const response = yield call(queryExercise, payload);
      yield put({
        type: 'queryItem',
        payload: response,
      });
    },

    *favorite({ payload }, { call, put }) {
      const response = yield call(favoriteExercise, payload);
      if (response == 'OK') message.success(t('component.lorug.question.set.added'));
      yield put({
        type: 'toggleFavoritedStatus',
        payload: response,
      });
    },

    *unfavorite({ payload }, { call, put }) {
      const response = yield call(unfavoriteExercise, payload);
      if (response == 'OK') message.success(t('component.lorug.question.set.removed'));
      yield put({
        type: 'toggleFavoritedStatus',
        payload: response,
      });
    },
  },

  reducers: {
    queryItem(state, action) {
      return {
        item: action.payload.exercise,
        isFavorited: action.payload.exercise.favorited,
      };
    },
    toggleFavoritedStatus(state, action) {
      return {
        item: state?.item,
        isFavorited: !state?.isFavorited,
      };
    },
  },
};

export default Model;
