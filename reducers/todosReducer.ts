import { Reducer } from "redux";
import {
  FLUSH,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  REHYDRATE,
} from "redux-persist";

export interface Todo {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
}

interface TodosState {
  todos: Todo[];
  completed: Todo[];
}

const initialState: TodosState = {
  todos: [],
  completed: [],
};

export type TodosAction =
  | { type: "FETCH_TODOS"; payload: Todo[] }
  | { type: "ADD_TODO"; payload: Todo }
  | { type: "TOGGLE_COMPLETE"; payload: Todo }
  | { type: "EDIT_TODO"; payload: Todo }
  | { type: "DELETE_TODO"; payload: number }
  | { type: "RESTORE_STATE"; payload: TodosState }
  | { type: typeof REHYDRATE; payload: TodosState }
  | { type: typeof PERSIST }
  | { type: typeof REGISTER }
  | { type: typeof PURGE }
  | { type: typeof FLUSH }
  | { type: typeof PAUSE };

const todosReducer: Reducer<TodosState, TodosAction> = (
  state = initialState,
  action
) => {
  switch (action.type) {
    case "FETCH_TODOS":
      return {
        todos: action.payload.filter((todo) => !todo.completed),
        completed: action.payload.filter((todo) => todo.completed),
      };
    case "ADD_TODO":
      return {
        ...state,
        todos: [...state.todos, action.payload],
      };
    case "TOGGLE_COMPLETE": {
      const toggled = action.payload;

      if (toggled.completed) {
        return {
          todos: state.todos.filter((t) => t.id !== toggled.id),
          completed: [...state.completed, toggled],
        };
      }

      return {
        todos: [...state.todos, toggled],
        completed: state.completed.filter((t) => t.id !== toggled.id),
      };
    }
    case "EDIT_TODO":
      const editInTodos = state.todos.map((todo) =>
        todo.id === action.payload.id ? action.payload : todo
      );
      const editInCompleted = state.completed.map((todo) =>
        todo.id === action.payload.id ? action.payload : todo
      );
      return { todos: editInTodos, completed: editInCompleted };
    case "DELETE_TODO":
      return {
        todos: state.todos.filter((todo) => todo.id !== action.payload),
        completed: state.completed.filter((todo) => todo.id !== action.payload),
      };
    case "RESTORE_STATE":
      return action.payload;
    case REHYDRATE:
      return action.payload || state;
    default:
      return state;
  }
};

export default todosReducer;
