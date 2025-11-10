import React from "react";
import { useSelector } from "react-redux";
import "./TopBox.scss";
import FavoriteIcon from "@mui/icons-material/Favorite";

const TopBox = () => {
  const dishes = useSelector((state) => state.dishes.list);
  const favorites = useSelector((state) => state.favorites.items);

  const favoriteCounts = {};
  Object.values(favorites).forEach((userFavList) => {
    userFavList.forEach((dishId) => {
      favoriteCounts[dishId] = (favoriteCounts[dishId] || 0) + 1;
    });
  });

  const topLikedDishes = [...dishes]
    .map((dish) => ({
      ...dish,
      likes: favoriteCounts[dish.id] || 0,
    }))
    .sort((a, b) => b.likes - a.likes)
    .slice(0, 4);

  return (
    <div className="topBox">
      <h1>Top Liked Dishes</h1>
      <div className="list">
        {topLikedDishes.map((dish) => (
          <div className="listItem" key={dish.id}>
            <div className="user">
              <img src={dish.image} alt={dish.title} />
              <div className="dishTexts">
                <span className="dishtitle">{dish.title}</span>
                <span className="username">By: {dish.adderUser}</span>
              </div>
            </div>

            <span className="amount">
              <FavoriteIcon
                style={{
                  color: "crimson",
                  marginRight: "5px",
                  fontSize: "22px",
                  verticalAlign: "middle",
                }}
              />
              {dish.likes}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopBox;
