import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../services/api';

const initialState = {
  todos: [],
  isLoading: false,
  isError: false,
  message: '',
  total: 0,
  pages: 0
};

export const getTodos = createAsyncThunk('todos/getAll', async (queryParams, thunkAPI) => {
  try {
    const response = await api.get(`/todo/all?${queryParams}`);
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message || error.toString();
    return thunkAPI.rejectWithValue(message);
  }
});

export const createTodo = createAsyncThunk('todos/create', async (todoData, thunkAPI) => {
  try {
    const response = await api.post('/todo/create', todoData);
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message || error.toString();
    return thunkAPI.rejectWithValue(message);
  }
});

export const updateTodo = createAsyncThunk('todos/update', async ({ id, todoData }, thunkAPI) => {
  try {
    const response = await api.put(`/todo/update/${id}`, todoData);
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message || error.toString();
    return thunkAPI.rejectWithValue(message);
  }
});

export const deleteTodo = createAsyncThunk('todos/delete', async (id, thunkAPI) => {
  try {
    const response = await api.delete(`/todo/delete/${id}`);
    return { id, message: response.data.message };
  } catch (error) {
    const message = error.response?.data?.message || error.message || error.toString();
    return thunkAPI.rejectWithValue(message);
  }
});

export const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    resetTodos: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(getTodos.pending, (state) => { state.isLoading = true; })
      .addCase(getTodos.fulfilled, (state, action) => {
        state.isLoading = false;
        state.todos = action.payload.todos;
        state.total = action.payload.total;
        state.pages = action.payload.pages;
      })
      .addCase(getTodos.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(createTodo.fulfilled, (state, action) => {
        state.todos.unshift(action.payload.todo);
      })
      .addCase(updateTodo.fulfilled, (state, action) => {
        state.todos = state.todos.map((todo) => 
          todo._id === action.payload.todo._id ? action.payload.todo : todo
        );
      })
      .addCase(deleteTodo.fulfilled, (state, action) => {
        state.todos = state.todos.filter((todo) => todo._id !== action.payload.id);
      });
  },
});

export const { resetTodos } = todoSlice.actions;
export default todoSlice.reducer;
