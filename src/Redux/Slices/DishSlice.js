
import { createSlice } from "@reduxjs/toolkit";

const storedDishes = JSON.parse(localStorage.getItem("dishes")) || [];
const dishSlice = createSlice({
  name: "dishes",
  initialState: {
    list: storedDishes,
  },
  reducers: {
    addDish: (state, action) => {
      state.list.push(action.payload);
      localStorage.setItem("dishes", JSON.stringify(state.list));
    },

    deleteDish: (state, action) => {
      state.list = state.list.filter(dish => dish.id !== action.payload);
      localStorage.setItem("dishes", JSON.stringify(state.list));
    },

    //Global Rating System
    rateDish: (state, action) => {
      const { dishId, userId, rating } = action.payload;

      const dish = state.list.find(d => d.id === dishId);
      if (!dish) return;

      if (!dish.ratings) dish.ratings = [];

      const existing = dish.ratings.find(r => r.userId === userId);

      if (existing) {
        existing.value = rating;
      } else {
        dish.ratings.push({ userId, value: rating });
      }

      //Recalculate global average rating
      const total = dish.ratings.reduce((sum, r) => sum + r.value, 0);
      dish.averageRating = total / dish.ratings.length;

      localStorage.setItem("dishes", JSON.stringify(state.list));
    }
  }
});

export const { addDish, deleteDish, rateDish } = dishSlice.actions;
export default dishSlice.reducer;
