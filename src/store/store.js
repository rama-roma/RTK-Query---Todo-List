import { configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import { todo } from '../services/todo'
import { todos } from '../services/todos'

export const store = configureStore({
  reducer: {
    [todo.reducerPath]: todo.reducer,
    [todos.reducerPath]: todos.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      todo.middleware,
      todos.middleware
    ),
})

setupListeners(store.dispatch)
