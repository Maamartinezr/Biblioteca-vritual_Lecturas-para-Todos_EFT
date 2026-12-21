import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getBooks, getGenres } from '../services/rest/books';

export const loadBooks = createAsyncThunk(
  'books/load',
  async () => {
    const [items, genres] = await Promise.all([getBooks(), getGenres()]);
    return { items, genres };
  },
  { condition: (_, { getState }) => getState().books.status !== 'loading' },
);

const slice = createSlice({
  name: 'books',
  initialState: { items: [], genres: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) =>
    builder
      .addCase(loadBooks.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loadBooks.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.items;
        state.genres = action.payload.genres;
      })
      .addCase(loadBooks.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      }),
});
export default slice.reducer;
