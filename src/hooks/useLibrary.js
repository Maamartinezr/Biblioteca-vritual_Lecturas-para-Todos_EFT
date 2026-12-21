import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loadBooks } from '../store/booksSlice';
import { loadUsers } from '../store/usersSlice';

export function useBooks() {
  const dispatch = useDispatch();
  const books = useSelector((state) => state.books);
  useEffect(() => {
    if (books.status === 'idle') dispatch(loadBooks());
  }, [books.status, dispatch]);
  return { ...books, retry: () => dispatch(loadBooks()) };
}
export function useUsers() {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.users);
  useEffect(() => {
    if (users.status === 'idle') dispatch(loadUsers());
  }, [users.status, dispatch]);
  return { ...users, retry: () => dispatch(loadUsers()) };
}
