import { createSlice } from "@reduxjs/toolkit";

const storedUser = JSON.parse(sessionStorage.getItem("activeUser"));

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: storedUser || null,
    isLoggedIn: !!storedUser
  },
  reducers: {
    login: (state, action) => {
      state.user = action.payload;
      state.isLoggedIn = true;
      sessionStorage.setItem("activeUser", JSON.stringify(action.payload));
    },
    logout: (state) => {
      state.user = null;
      state.isLoggedIn = false;
      sessionStorage.removeItem("activeUser");
    }
  }
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
