import React from 'react';
import { CheckCircle } from 'lucide-react';
import { TodoItem } from './TodoItem';
import { useAppSelector } from '../hooks/useAppSelector';

export const TodoList = () => {
  const { todos, filter } = useAppSelector(state => state.todos);

  const filteredTodos = todos.filter(todo => {
    switch (filter) {
      case 'active':
        return !todo.completed;
      case 'completed':
        return todo.completed;
      default:
        return true;
    }
  });

  if (filteredTodos.length === 0) {
    return (
      <div className="text-center py-12">
        <CheckCircle size={64} className="mx-auto text-gray-300 mb-4" />
        <p className="text-gray-500 text-lg">
          {filter === 'active' && todos.length > 0
            ? "Great job! You've completed all your todos!"
            : filter === 'completed' && todos.length > 0
            ? "No completed todos yet"
            : "No todos yet. Add one above!"}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {filteredTodos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
};