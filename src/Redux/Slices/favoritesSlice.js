import { createSlice } from "@reduxjs/toolkit";

const storedFavorites = JSON.parse(localStorage.getItem("favorites")) || {};
const favoritesSlice = createSlice({
  name: "favorites",
  initialState: {
    items: storedFavorites, 
  },
  reducers: {
    toggleFavorite: (state, action) => {
      const { userId, dishId } = action.payload;
      if (!state.items[userId]) state.items[userId] = [];

      if (state.items[userId].includes(dishId)) {
        state.items[userId] = state.items[userId].filter(id => id !== dishId);
      } else {
        state.items[userId].push(dishId);
      }
      localStorage.setItem("favorites", JSON.stringify(state.items));
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;