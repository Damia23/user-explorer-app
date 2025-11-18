import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserState {
  sortOrder: 'asc' | 'desc';
  favourites: number[]; 
}

const initialState: UserState = {
  sortOrder: 'asc',
  favourites: [],
};

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    toggleSortOrder: (state) => {
      state.sortOrder = state.sortOrder === 'asc' ? 'desc' : 'asc';
    },
    toggleFavourite: (state, action: PayloadAction<number>) => {
      const id = action.payload;
      if (state.favourites.includes(id)) {
        state.favourites = state.favourites.filter((x) => x !== id);
      } else {
        state.favourites.push(id);
      }
    },
  },
});

export const { toggleSortOrder, toggleFavourite } = userSlice.actions;
export default userSlice.reducer;
