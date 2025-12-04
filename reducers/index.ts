// reducers/index.ts
import { combineReducers } from 'redux';
import todosReducer from './todosReducer'; // We'll create this

const rootReducer = combineReducers({
  todos: todosReducer,
});

export default rootReducer;

export type RootState = ReturnType<typeof rootReducer>;