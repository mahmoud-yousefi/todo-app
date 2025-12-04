import { combineReducers } from 'redux';
import todosReducer from './todosReducer';

const appReducer = combineReducers({
  todos: todosReducer,
});

const rootReducer = (state: RootState | undefined, action: any) => {
  return appReducer(state, action);
};

export default rootReducer;
export type RootState = ReturnType<typeof appReducer>;
