import { createSelector } from '@reduxjs/toolkit';
import { collectionStats } from '../utils/library';
export const selectStats = createSelector([(state) => state.books.items], collectionStats);
export const selectActiveLoans = createSelector([(state) => state.users.items], (users) =>
  users.flatMap((user) => user.prestamos.map((loan) => ({ ...loan, usuario: user.nombre }))),
);
