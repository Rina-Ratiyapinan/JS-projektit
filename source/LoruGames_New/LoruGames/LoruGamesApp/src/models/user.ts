import type { Effect, Reducer } from 'umi';
import { query as queryUsers, queryCurrent } from '@/services/user';

export interface CurrentUser {
  id: string;
  name: string;
  fullName: string;
  email?: string;
  token: string;
  avatar: string;
  locale: string;
  currentAuthority: string;
  type: string;
  createdGroups: string[];
  followingGroups: [any];
  activeGroup: any;

  hasValidLicense: boolean;
  trialActivated: boolean;
  subsciptionType: boolean;
  webConfig: any;
}

export interface UserModelState {
  currentUser?: CurrentUser;
}

export interface UserModelType {
  namespace: 'user';
  state: UserModelState;
  effects: {
    fetchUsers: Effect;
    fetchCurrent: Effect;
  };
  reducers: {
    saveCurrentUser: Reducer<UserModelState>;
    changeNotifyCount: Reducer<UserModelState>;
  };
}

const UserModel: UserModelType = {
  namespace: 'user',

  state: {
    currentUser: {},
  },

  effects: {
    *fetchUsers(_, { call, put }) {
      const response = yield call(queryUsers);
      yield put({
        type: 'save',
        payload: response,
      });
    },
    *fetchCurrent(_, { call, put }) {
      const response = yield call(queryCurrent);
      yield put({
        type: 'saveCurrentUser',
        payload: response,
      });
    },
  },

  reducers: {
    saveCurrentUser(state, action) {
      //# TODO TEMP IMPROVEMENT needed
      const userData = action.payload || {};
      window.user = userData;
      return {
        ...state,
        currentUser: action.payload || {},
      };
    },
    changeNotifyCount(
      state = {
        currentUser: {},
      },
      action,
    ) {
      return {
        ...state,
        currentUser: {
          ...state.currentUser,
          notifyCount: action.payload.totalCount,
          unreadCount: action.payload.unreadCount,
        },
      };
    },
  },
};

export default UserModel;
