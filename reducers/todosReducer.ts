// reducers/todosReducer.ts
import { Reducer } from 'redux';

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
  todos: [], // Incomplete todos
  completed: [], // Completed todos
};

type TodosAction =
  | { type: 'FETCH_TODOS'; payload: Todo[] }
  | { type: 'ADD_TODO'; payload: Todo }
  | { type: 'TOGGLE_COMPLETE'; payload: Todo }
  | { type: 'EDIT_TODO'; payload: Todo }
  | { type: 'DELETE_TODO'; payload: number };

const todosReducer: Reducer<TodosState, TodosAction> = (state = initialState, action) => {
  switch (action.type) {
    case 'FETCH_TODOS':
      return {
        todos: action.payload.filter(todo => !todo.completed),
        completed: action.payload.filter(todo => todo.completed),
      };
    case 'ADD_TODO':
      return {
        ...state,
        todos: [...state.todos, action.payload],
      };
    case 'TOGGLE_COMPLETE':
      const updatedTodos = state.todos
        .map(todo => (todo.id === action.payload.id ? { ...todo, completed: true } : todo))
        .filter(todo => !todo.completed);
      const updatedCompleted = [...state.completed, { ...action.payload, completed: true }];
      return { todos: updatedTodos, completed: updatedCompleted };
    case 'EDIT_TODO':
      const editInTodos = state.todos.map(todo =>
        todo.id === action.payload.id ? action.payload : todo
      );
      const editInCompleted = state.completed.map(todo =>
        todo.id === action.payload.id ? action.payload : todo
      );
      return { todos: editInTodos, completed: editInCompleted };
    case 'DELETE_TODO':
      return {
        todos: state.todos.filter(todo => todo.id !== action.payload),
        completed: state.completed.filter(todo => todo.id !== action.payload),
      };
    default:
      return state;
  }
};

export default todosReducer;