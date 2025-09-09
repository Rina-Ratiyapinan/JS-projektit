import type { Effect} from 'umi';
import { history } from 'umi';
import { message } from 'antd';
import { submitNewExercise } from './service';

export interface ModelType {
  namespace: string;
  state: {};
  effects: {
    submitAdvancedForm: Effect;
  };
}

const Model: ModelType = {
  namespace: 'createNewExercise',

  state: {},

  effects: {
    *submitAdvancedForm({ payload }, { call }) {

      yield call(submitNewExercise, payload);
      message.success('Saved successfully!');
      history.push('/portal/group-exercises?setCreated')
    },
  },
};

export default Model;
