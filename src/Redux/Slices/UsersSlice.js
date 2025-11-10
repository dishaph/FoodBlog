import { createSlice } from "@reduxjs/toolkit";

// Load existing users from localStorage
const storedUsers = JSON.parse(localStorage.getItem("users")) || [];

const usersSlice = createSlice({
  name: "users",
  initialState: {
    list: storedUsers, // All registered users
  },
  reducers: {
    registerUser: (state, action) => {
      const newUser = {
        ...action.payload,
        createdAt: new Date().toISOString(), //Add timestamp
      };
    
      state.list.push(newUser);
      localStorage.setItem("users", JSON.stringify(state.list));
    },
    makeAdmin: (state, action) => {
      const userId = action.payload;

      state.list = state.list.map((user) =>
        user.id === userId ? { ...user, role: "admin" } : user
      );
      localStorage.setItem("users", JSON.stringify(state.list)); //update
    },
  }
});

export const { registerUser, makeAdmin } = usersSlice.actions;
export default usersSlice.reducer;
