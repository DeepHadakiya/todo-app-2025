import React from 'react';
import { Provider } from 'react-redux';
import { ListTodo } from 'lucide-react';
import { store } from './store';
import { TodoForm } from './components/TodoForm';
import { TodoList } from './components/TodoList';
import { FilterBar } from './components/FilterBar';

function TodoApp() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 p-4">
      <div className="max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-xl border border-white/30">
            <ListTodo size={32} className="text-white" />
            <h1 className="text-3xl font-bold text-white">Todo App</h1>
          </div>
          <p className="text-white/90 mt-3 text-lg">
            Organize your tasks with style
          </p>
        </header>

        <main className="space-y-6">
          <TodoForm />
          <FilterBar />
          <TodoList />
        </main>

        <footer className="mt-12 text-center">
          <p className="text-white/70 text-sm">
            Built with React, Redux Toolkit & Tailwind CSS
          </p>
        </footer>
      </div>
    </div>
  );
}

function App() {
  return (
    <Provider store={store}>
      <TodoApp />
    </Provider>
  );
}

export default App;