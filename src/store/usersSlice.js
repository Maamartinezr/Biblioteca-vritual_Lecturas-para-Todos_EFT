import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getUsers } from '../services/graphql/loans';

export const loadUsers = createAsyncThunk('users/load', getUsers, {
  condition: (_, { getState }) => getState().users.status !== 'loading',
});
const slice = createSlice({
  name: 'users',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) =>
    builder
      .addCase(loadUsers.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loadUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(loadUsers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      }),
});
export default slice.reducer;
