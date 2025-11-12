import React from "react";
import { useSelector } from "react-redux";
import { Grid } from "@mui/material";

import DishCard from "../../Components/DishCard/DishCard";

const FavoritesPage = () => {
  const { user } = useSelector((state) => state.auth);
  const dishes = useSelector((state) => state.dishes.list);
  const allFavorites = useSelector((state) => state.favorites.items);
  const favoriteIds = allFavorites[user?.id] || [];
  const favoriteDishes = dishes.filter((dish) =>
    favoriteIds.includes(dish.id)
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Favorite Recipes</h2>
      {favoriteDishes.length === 0 ? (
        <p>No favorites added yet!</p>
      ) : (
        <Grid container spacing={{ xs: 2, sm: 3, md: 4 }}>
          {favoriteDishes.map((dish) => (
            <Grid item xs={12} sm={6} md={3} key={dish.id}>
              <DishCard dish={dish} />
            </Grid>
          ))}
        </Grid>
      )}
    </div>
  );
};
export default FavoritesPage;