// actions/todosActions.ts
import axios from 'axios';
import { Dispatch } from 'redux';
import { Todo } from '../reducers/todosReducer';

const API_BASE = 'https://dummyjson.com/todos';

export const fetchTodos = () => async (dispatch: Dispatch) => {
  try {
    const res = await axios.get<{ todos: Todo[] }>(`${API_BASE}?limit=10`); // Fetch 10 initial todos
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
      userId: 1, // Assume userId 1 for simplicity
    });
    dispatch({ type: 'ADD_TODO', payload: res.data });
  } catch (err) {
    console.error('Error adding todo:', err);
  }
};

export const toggleComplete = (id: number, currentCompleted: boolean) => async (dispatch: Dispatch) => {
  try {
    const res = await axios.patch<Todo>(`${API_BASE}/${id}`, { completed: !currentCompleted });
    dispatch({ type: 'TOGGLE_COMPLETE', payload: res.data });
  } catch (err) {
    console.error('Error toggling complete:', err);
  }
};

export const editTodo = (id: number, updatedText: string) => async (dispatch: Dispatch) => {
  try {
    const res = await axios.patch<Todo>(`${API_BASE}/${id}`, { todo: updatedText });
    dispatch({ type: 'EDIT_TODO', payload: res.data });
  } catch (err) {
    console.error('Error editing todo:', err);
  }
};

export const deleteTodo = (id: number) => async (dispatch: Dispatch) => {
  try {
    await axios.delete(`${API_BASE}/${id}`);
    dispatch({ type: 'DELETE_TODO', payload: id });
  } catch (err) {
    console.error('Error deleting todo:', err);
  }
};