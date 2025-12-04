import axios from 'axios';
import { Dispatch } from 'redux';
import { Todo } from '../reducers/todosReducer';
import { RootState } from '../reducers';

const API_BASE = 'https://dummyjson.com/todos';
const MAX_EXISTING_ID = 150;

export const fetchTodos = () => async (dispatch: Dispatch) => {
  try {
    const res = await axios.get<{ todos: Todo[] }>(`${API_BASE}?limit=10`);
    dispatch({ type: 'FETCH_TODOS', payload: res.data.todos });
  } catch (err) {
    console.error('Error fetching todos:', err);
  }
};

export const addTodo = (newTodo: string) => async (dispatch: Dispatch) => {
  try {
    const res = await axios.post<Todo>(`${API_BASE}/add`, {
      todo: newTodo,
      completed: false,
      userId: 1,
    });
    dispatch({ type: 'ADD_TODO', payload: res.data });
  } catch (err) {
    console.error('Error adding todo:', err);
  }
};

export const toggleComplete = (id: number) => async (dispatch: Dispatch, getState: () => RootState) => {
  const state = getState();
  const allTodos = [...state.todos.todos, ...state.todos.completed];
  const todo = allTodos.find(t => t.id === id);
  if (!todo) return;
  const newCompleted = !todo.completed;

  if (id <= MAX_EXISTING_ID) {
    try {
      dispatch({
        type: 'TOGGLE_COMPLETE',
        payload: { ...todo, completed: newCompleted }
      });      
      return;
    } catch (err) {
      console.error('Error toggling complete:', err);
    }
  }
  dispatch({ type: 'TOGGLE_COMPLETE', payload: { ...todo, completed: newCompleted } });
};

export const editTodo = (id: number, updatedText: string) => async (dispatch: Dispatch, getState: () => RootState) => {
  const state = getState();
  const allTodos = [...state.todos.todos, ...state.todos.completed];
  const todo = allTodos.find(t => t.id === id);
  if (!todo) return;

  if (id <= MAX_EXISTING_ID) {
    try {
      const res = await axios.patch<Todo>(`${API_BASE}/${id}`, { todo: updatedText });
      dispatch({ type: 'EDIT_TODO', payload: res.data });
      return;
    } catch (err) {
      console.error('Error editing todo:', err);
    }
  }
  dispatch({ type: 'EDIT_TODO', payload: { ...todo, todo: updatedText } });
};

export const deleteTodo = (id: number) => async (dispatch: Dispatch) => {
  if (id <= MAX_EXISTING_ID) {
    try {
      await axios.delete(`${API_BASE}/${id}`);
    } catch (err) {
      console.error('Error deleting todo:', err);
    }
  }
  dispatch({ type: 'DELETE_TODO', payload: id });
};