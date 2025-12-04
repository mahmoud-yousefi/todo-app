// pages/index.tsx
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTodos, addTodo, toggleComplete, editTodo, deleteTodo } from '../actions/todosActions';
import { RootState } from '../reducers';
import { Todo } from '../reducers/todosReducer';
import { FaPlus, FaPencilAlt, FaTrash } from 'react-icons/fa';

export default function Home() {
  const dispatch = useDispatch();
  const { todos, completed } = useSelector((state: RootState) => state.todos);
  const [newTask, setNewTask] = useState<string>('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState<string>('');

  useEffect(() => {
    dispatch(fetchTodos()); // Fetch on load
  }, [dispatch]);

  const handleAdd = () => {
    if (newTask.trim()) {
      dispatch(addTodo(newTask));
      setNewTask('');
    }
  };

  const startEdit = (id: number, text: string) => {
    setEditingId(id);
    setEditText(text);
  };

  const saveEdit = (id: number) => {
    if (editText.trim()) {
      dispatch(editTodo(id, editText));
    }
    setEditingId(null);
  };

  const getTodoById = (id: number): Todo | undefined => {
    return [...todos, ...completed].find(todo => todo.id === id);
  };

  return (
    <div className="min-h-screen bg-blue-100 flex flex-col items-center p-4">
      <h1 className="text-2xl font-bold text-blue-600 mb-4">To-Do App</h1>

      {/* Add Item Section */}
      <div className="bg-white shadow-md rounded-md p-4 w-full max-w-md mb-4">
        <div className="flex items-center mb-2">
          <div className="bg-blue-500 text-white p-2 rounded-md mr-2">
            <FaPencilAlt />
          </div>
          <h2 className="font-semibold">ADD ITEM</h2>
        </div>
        <input
          type="text"
          placeholder="What do you want to do?"
          value={newTask}
          onChange={e => setNewTask(e.target.value)}
          className="w-full border-b border-blue-300 focus:outline-none mb-2"
        />
        <button
          onClick={handleAdd}
          className="bg-blue-500 text-white rounded-full p-2 float-right"
        >
          <FaPlus />
        </button>
      </div>

      {/* To-Do List Section */}
      <div className="bg-white shadow-md rounded-md p-4 w-full max-w-md mb-4">
        <div className="flex items-center mb-2">
          <div className="bg-orange-500 text-white p-2 rounded-md mr-2">
            <FaPencilAlt /> {/* Adjust icon if needed */}
          </div>
          <h2 className="font-semibold">TO-DO LIST</h2>
        </div>
        {todos.map(todo => (
          <div key={todo.id} className="flex items-center mb-2">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => dispatch(toggleComplete(todo.id, todo.completed))}
              className="mr-2 text-blue-500"
            />
            {editingId === todo.id ? (
              <input
                type="text"
                value={editText}
                onChange={e => setEditText(e.target.value)}
                onBlur={() => saveEdit(todo.id)}
                onKeyDown={e => e.key === 'Enter' && saveEdit(todo.id)}
                className="flex-grow border-b border-blue-300 focus:outline-none"
              />
            ) : (
              <span className="flex-grow">{todo.todo}</span>
            )}
            <button onClick={() => startEdit(todo.id, todo.todo)} className="text-green-500 mx-2">
              <FaPencilAlt />
            </button>
            <button onClick={() => dispatch(deleteTodo(todo.id))} className="text-red-500">
              <FaTrash />
            </button>
          </div>
        ))}
      </div>

      {/* Completed Section */}
      <div className="bg-white shadow-md rounded-md p-4 w-full max-w-md">
        <div className="flex items-center mb-2">
          <div className="bg-green-500 text-white p-2 rounded-md mr-2">
            <FaPencilAlt /> {/* Checkmark icon would be better, but matching image */}
          </div>
          <h2 className="font-semibold">COMPLETED</h2>
        </div>
        {completed.map(todo => (
          <div key={todo.id} className="flex items-center mb-2">
            {editingId === todo.id ? (
              <input
                type="text"
                value={editText}
                onChange={e => setEditText(e.target.value)}
                onBlur={() => saveEdit(todo.id)}
                onKeyDown={e => e.key === 'Enter' && saveEdit(todo.id)}
                className="flex-grow border-b border-blue-300 focus:outline-none"
              />
            ) : (
              <span className="flex-grow">{todo.todo}</span>
            )}
            <button onClick={() => startEdit(todo.id, todo.todo)} className="text-green-500 mx-2">
              <FaPencilAlt />
            </button>
            <button onClick={() => dispatch(deleteTodo(todo.id))} className="text-red-500">
              <FaTrash />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}