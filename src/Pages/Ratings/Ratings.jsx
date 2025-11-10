import React from "react";
import { useSelector } from "react-redux";
import "./Ratings.scss";
import StarIcon from "@mui/icons-material/Star";

const Ratings = () => {
  const users = useSelector((state) => state.users.list);
  const dishes = useSelector((state) => state.dishes.list);

  // Flat ratings with correct name + id
  const ratingsData = dishes.flatMap((dish) =>
    dish.ratings?.map((r) => ({
      dishName: dish.title || "Unnamed Dish",
      userId: r.userId, //  lookup by id
      rating: r.value,
    })) || []
  );

  //  Get username from stored users using id
  const getUserDetails = (userId) => {
    const user = users.find((u) => u.id === userId);
    return {
      name: user ? `${user.firstName} ${user.lastName}` : "Unknown User",
      email: user ? user.email : "Unknown Email"
    };
  };

  return (
    <div className="ratingsPage">
      <h1>Ratings</h1>

      <table className="ratingsTable">
        <thead>
          <tr>
            <th>User</th>
            <th>Email</th>
            <th>Dish</th>
            <th>Rating <StarIcon style={{ color: "gold", fontSize: "28px", verticalAlign: "middle" }} /></th>
          </tr>
        </thead>

        <tbody>
          {ratingsData.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ textAlign: "center" }}>
                No Ratings Yet
              </td>
            </tr>
          ) : (
            ratingsData.map((rate, idx) => {
              const user = getUserDetails(rate.userId);
              return (
                <tr key={idx}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{rate.dishName}</td>
                  <td>{rate.rating} <StarIcon style={{ color: "gold", fontSize: "25px", verticalAlign: "middle" }} /></td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Ratings;
