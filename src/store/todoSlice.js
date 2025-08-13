import { createSlice } from '@reduxjs/toolkit';

const loadTodosFromStorage = () => {
  try {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  } catch {
    return [];
  }
};

const saveTodosToStorage = (todos) => {
  try {
    localStorage.setItem('todos', JSON.stringify(todos));
  } catch {
    // Handle storage errors silently
  }
};

const initialState = {
  todos: loadTodosFromStorage(),
  filter: 'all',
};

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      const newTodo = {
        id: Date.now().toString(),
        text: action.payload.trim(),
        completed: false,
        createdAt: Date.now(),
      };
      state.todos.push(newTodo);
      saveTodosToStorage(state.todos);
    },
    toggleTodo: (state, action) => {
      const todo = state.todos.find(todo => todo.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
        saveTodosToStorage(state.todos);
      }
    },
    deleteTodo: (state, action) => {
      state.todos = state.todos.filter(todo => todo.id !== action.payload);
      saveTodosToStorage(state.todos);
    },
    editTodo: (state, action) => {
      const todo = state.todos.find(todo => todo.id === action.payload.id);
      if (todo) {
        todo.text = action.payload.text.trim();
        saveTodosToStorage(state.todos);
      }
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    clearCompleted: (state) => {
      state.todos = state.todos.filter(todo => !todo.completed);
      saveTodosToStorage(state.todos);
    },
  },
});

export const { addTodo, toggleTodo, deleteTodo, editTodo, setFilter, clearCompleted } = todoSlice.actions;
export default todoSlice.reducer;