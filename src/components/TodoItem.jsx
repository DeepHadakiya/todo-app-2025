import React, { useState } from 'react';
import { Check, X, Edit2, Save } from 'lucide-react';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { toggleTodo, deleteTodo, editTodo } from '../store/todoSlice';

export const TodoItem = ({ todo }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const dispatch = useAppDispatch();

  const handleToggle = () => {
    dispatch(toggleTodo(todo.id));
  };

  const handleDelete = () => {
    dispatch(deleteTodo(todo.id));
  };

  const handleEdit = () => {
    if (isEditing && editText.trim()) {
      dispatch(editTodo({ id: todo.id, text: editText }));
      setIsEditing(false);
    } else {
      setIsEditing(true);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleEdit();
    } else if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  return (
    <div className="group bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 border border-white/20 hover:bg-white/90">
      <div className="flex items-center gap-3">
        <button
          onClick={handleToggle}
          className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
            todo.completed
              ? 'bg-green-500 border-green-500 hover:bg-green-600'
              : 'border-gray-300 hover:border-green-400 hover:bg-green-50'
          }`}
        >
          {todo.completed && <Check size={14} className="text-white" />}
        </button>

        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyPress}
            onBlur={() => setIsEditing(false)}
            className="flex-1 px-2 py-1 bg-transparent border-b-2 border-blue-300 focus:border-blue-500 focus:outline-none text-gray-800"
            autoFocus
          />
        ) : (
          <span
            className={`flex-1 text-gray-800 transition-all duration-200 ${
              todo.completed
                ? 'line-through text-gray-500'
                : 'hover:text-gray-900'
            }`}
          >
            {todo.text}
          </span>
        )}

        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={handleEdit}
            className={`p-1.5 rounded-lg transition-all duration-200 hover:scale-110 ${
              isEditing
                ? 'bg-green-100 text-green-600 hover:bg-green-200'
                : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
            }`}
          >
            {isEditing ? <Save size={16} /> : <Edit2 size={16} />}
          </button>
          <button
            onClick={handleDelete}
            className="p-1.5 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-all duration-200 hover:scale-110"
          >
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};