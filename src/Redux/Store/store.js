import { configureStore } from "@reduxjs/toolkit";
import AuthReducer from "../Slices/AuthSlice";
import UsersReducer from "../Slices/UsersSlice";
import DishReducer from "../Slices/DishSlice";
import favoritesReducer from "../Slices/favoritesSlice";

export const store = configureStore({
    reducer: {
        auth: AuthReducer,
        users: UsersReducer,
        dishes: DishReducer,
        favorites: favoritesReducer,
    }
})