import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Header.scss";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../Redux/Slices/AuthSlice";

function Header() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { isLoggedIn, user } = useSelector((state) => state.auth);

  const isAdmin = user?.role === "admin";

  return (
    <header className="header">
      <nav>
        {isAdmin ? (
          <>
            <NavLink to="/admin-panel">Dashboard</NavLink>
            <NavLink to="/add-dish">Add Dish</NavLink>
            <NavLink to="/">Posts</NavLink>
            <NavLink to="/users">Users</NavLink>
            <NavLink to="/ratings">Ratings</NavLink>
            <NavLink to="/favourites">Favorites</NavLink>
          </>
        ) : (
          <>
            <NavLink to="/">Dashboard</NavLink>
            <NavLink to="/add-dish">Add Dish</NavLink>
            <NavLink to="/favourites">Your Favourites</NavLink>
          </>
        )}
      </nav>

      <div className="profile">
        {isLoggedIn ? (
          <button onClick={() => dispatch(logout())}>Logout</button>
        ) : (
          <button onClick={() => navigate("/login")}>Login/Signup</button>
        )}
      </div>
    </header>
  );
}
export default Header;