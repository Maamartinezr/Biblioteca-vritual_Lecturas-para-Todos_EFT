import { configureStore } from '@reduxjs/toolkit';
import books from './booksSlice';
import users from './usersSlice';
export const createLibraryStore = (preloadedState) =>
  configureStore({ reducer: { books, users }, preloadedState });
export const store = createLibraryStore();
