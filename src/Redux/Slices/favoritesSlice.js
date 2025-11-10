import { createSlice } from "@reduxjs/toolkit";

const storedFavorites = JSON.parse(localStorage.getItem("favorites")) || {};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState: {
    items: storedFavorites, // Load from LocalStorage
  },
  reducers: {
    toggleFavorite: (state, action) => {
      const { userId, dishId } = action.payload;
      if (!state.items[userId]) state.items[userId] = [];

      if (state.items[userId].includes(dishId)) {
        //Remove if already favorite
        state.items[userId] = state.items[userId].filter(id => id !== dishId);
      } else {
        //Add if not present
        state.items[userId].push(dishId);
      }

      //Save to LocalStorage
      localStorage.setItem("favorites", JSON.stringify(state.items));
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;