import type { Effect, Reducer } from 'umi';
import type { ExerciseDataType } from '../../globalDataTypes';
import { queryExercises } from './service';

export interface StateType {
  list: ExerciseDataType[];
}


export interface ModelType {
  namespace: string;
  state: StateType;
  effects: {
    fetch: Effect;
    appendFetch: Effect;
  };
  reducers: {
    queryList: Reducer<StateType>;
    appendList: Reducer<StateType>;
  };
}

const Model: ModelType = {
  namespace: 'exerciseBrowser',

  state: {
    list: [],
  },

  effects: {
    *fetch({ payload }, { call, put }) {
      const response = yield call(queryExercises, payload);
      yield put({
        type: 'queryList',
        payload: Array.isArray(response.exercises) ? response : [],
      });
    },
    *appendFetch({ payload }, { call, put }) {
      const response = yield call(queryExercises, payload);
      yield put({
        type: 'appendList',
        payload: Array.isArray(response.exercises) ? response : [],
      });
    },
  },

  reducers: {
    queryList(state, action) {
      return {
        ...state,
        list: action.payload.exercises,
      };
    },
    appendList(state, action) {
      return {
        ...state,
        list: (state as StateType).list.concat(action.payload.exercises),
      };
    },
  },
};

export default Model;
