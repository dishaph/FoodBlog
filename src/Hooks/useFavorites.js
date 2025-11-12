import { useSelector, useDispatch } from "react-redux";
import { toggleFavorite } from "../Redux/Slices/favoritesSlice";
import { useCallback } from "react";

export const useFavorites = (dishId) => {
    const dispatch = useDispatch();
    const user = useSelector((state) => state.auth.user);
    const favorites = useSelector(
        (state) => state.favorites.items[user?.id] || []
    );
    const isFavorited = favorites.includes(dishId);
    const handleToggleFavorite = useCallback(() => {
        if (!user) {
            alert("Please login to add favorites!");
            return;
        }
        dispatch(toggleFavorite({ userId: user.id, dishId }));
    }, [user, dishId, dispatch]); 
    return { isFavorited, handleToggleFavorite, user };
};