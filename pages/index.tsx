import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTodos, addTodo, toggleComplete, editTodo, deleteTodo } from '../actions/todosActions';
import { RootState } from '../reducers';
import { Todo } from '../reducers/todosReducer';
import { FaPlus, FaPencilAlt, FaTrash, FaClipboard, FaListUl, FaCheck } from 'react-icons/fa';
import { AppDispatch } from '@/redux/store';

export default function Home() {
    const dispatch = useDispatch<AppDispatch>();
    const { todos, completed } = useSelector((state: RootState) => state.todos);
    const [newTask, setNewTask] = useState<string>('');
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editText, setEditText] = useState<string>('');

    useEffect(() => {
        if (todos.length === 0 && completed.length === 0) {
            dispatch(fetchTodos());
        }
    }, []);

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

    // const getTodoById = (id: number): Todo | undefined => {
    //     return [...todos, ...completed].find(todo => todo.id === id);
    // };

    return (
        <>
            <div className='bg-primaryColor w-full fixed top-0 left-0 z-10'>
                <h1 className="text-2xl font-bold text-white m-4 text-center">To-Do App</h1>
            </div>
            <div className="min-h-screen bg-white flex flex-col gap-6 items-center p-4 text-gray-800 pt-20">
                <div className="bg-white shadow-[0_3px_10px_rgba(0,0,0,0.1)] rounded-md p-4 w-full max-w-md mt-8 mb-4 relative">
                    <div className="flex items-end absolute -top-5 left-4">
                        <div className="bg-primaryColor text-white p-4 rounded-md mr-2 shadow-md">
                            <FaClipboard size={24} />
                        </div>
                        <h2 className="font-semibold text-textPrimaryColor pb-1">ADD ITEM</h2>
                    </div>
                    <p className='mt-8 pt-4 text-xs text-textColor border-t border-gray-200'>What do you want to do?</p>
                    <div className='flex gap-10'>
                        <input
                            type="text"
                            value={newTask}
                            onChange={e => setNewTask(e.target.value)}
                            className="w-full border-b border-blue-300 focus:outline-none mb-2 text-gray-800 placeholder-gray-500"
                        />
                        <button
                            onClick={handleAdd}
                            className="bg-blue-500 text-white rounded-full p-2 float-right"
                        >
                            <FaPlus />
                        </button>
                    </div>
                </div>

                <div className="bg-white shadow-[0_3px_10px_rgba(0,0,0,0.1)] rounded-md p-4 w-full max-w-md mb-4 relative">
                    <div className="flex items-end absolute -top-5 left-4">
                        <div className="bg-secondaryColor text-white p-4 rounded-md mr-2 shadow-md">
                            <FaListUl size={24} />
                        </div>
                        <h2 className="font-semibold text-textPrimaryColor pb-1">TO-DO LIST</h2>
                    </div>
                    <div className="mt-6">
                        {todos.map(todo => ( 
                            <div key={todo.id} className="flex items-center mb-2">
                                <button
                                    onClick={() => dispatch(toggleComplete(todo.id))}
                                    className={`
        w-6 h-6 flex items-center justify-center rounded-full mr-2 transition bg-primaryColor text-white shadow
    `}
                                >
                                    <FaCheck size={12} />
                                </button>
                                {editingId === todo.id ? (
                                    <input
                                        type="text"
                                        value={editText}
                                        onChange={e => setEditText(e.target.value)}
                                        onBlur={() => saveEdit(todo.id)}
                                        onKeyDown={e => e.key === 'Enter' && saveEdit(todo.id)}
                                        className="flex-grow border-b border-blue-300 focus:outline-none text-gray-800"
                                    />
                                ) : (
                                    <span title={todo.todo} className="flex-grow text-gray-800 text-ellipsis overflow-hidden whitespace-nowrap w-[80%]">{todo.todo}</span>
                                )}
                                <button onClick={() => startEdit(todo.id, todo.todo)} className="text-green-600 mx-2">
                                    <FaPencilAlt />
                                </button>
                                <button onClick={() => dispatch(deleteTodo(todo.id))} className="text-red-600">
                                    <FaTrash />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white shadow-[0_3px_10px_rgba(0,0,0,0.1)] rounded-md p-4 w-full max-w-md relative">
                    <div className="flex items-end absolute -top-5 left-4">
                        <div className="bg-thirdColor text-white p-4 rounded-md mr-2 shadow-md">
                            <FaCheck size={24} />
                        </div>
                        <h2 className="font-semibold text-textPrimaryColor pb-1">COMPLETED</h2>
                    </div>
                    <div className="mt-6">
                        {completed.map(todo => (
                            <div key={todo.id} className="flex items-center mb-2">
                                {editingId === todo.id ? (
                                    <input
                                        type="text"
                                        value={editText}
                                        onChange={e => setEditText(e.target.value)}
                                        onBlur={() => saveEdit(todo.id)}
                                        onKeyDown={e => e.key === 'Enter' && saveEdit(todo.id)}
                                        className="flex-grow border-b border-blue-300 focus:outline-none text-gray-800"
                                    />
                                ) : (
                                    <span className="flex-grow text-gray-800">{todo.todo}</span>
                                )}
                                <button onClick={() => startEdit(todo.id, todo.todo)} className="text-green-600 mx-2">
                                    <FaPencilAlt />
                                </button>
                                <button onClick={() => dispatch(deleteTodo(todo.id))} className="text-red-600">
                                    <FaTrash />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}