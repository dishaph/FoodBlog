import React, { useState } from "react";
import { useSelector } from "react-redux";
import DishCard from "../../Components/DishCard/DishCard";
import { Grid, TextField, Chip, Menu, MenuItem, Box } from "@mui/material";
import "./Dashboard.scss";

const Dashboard = () => {
  const dishes = useSelector((state) => state.dishes.list);
  const activeUser = useSelector((state) => state.auth.user);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortOption, setSortOption] = useState("");
  const [filterAnchor, setFilterAnchor] = useState(null);
  const [sortAnchor, setSortAnchor] = useState(null);
  const allCategories = ["Indian", "Chinese", "Italian", "Mexican", "Dessert"];
  const openFilterMenu = (e) => setFilterAnchor(e.currentTarget);
  const closeFilterMenu = () => setFilterAnchor(null);
  const openSortMenu = (e) => setSortAnchor(e.currentTarget);
  const closeSortMenu = () => setSortAnchor(null);

  //filtered catalogue as per user preference
  const filteredByPreference =
  activeUser?.role === "admin"
    ? dishes
    : activeUser
    ? dishes.filter((dish) =>
        dish.categories?.some((cat) =>
          activeUser.preferredCategories.includes(cat)
        ) || dish.addedBy === activeUser.id
      )
    : dishes;

  let finalFilteredDishes = filteredByPreference.filter((dish) => {
    const matchesSearch =
      dish.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dish.summary?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory ? dish.categories?.includes(selectedCategory) : true;

    return matchesSearch && matchesCategory;
  });

  if (sortOption === "newest") {
    finalFilteredDishes = finalFilteredDishes.sort(
      (a, b) => new Date(b.dateAdded) - new Date(a.dateAdded)
    );
  } else if (sortOption === "rating") {
    finalFilteredDishes = finalFilteredDishes.sort(
      (a, b) => (b.averageRating || 0) - (a.averageRating || 0)
    );
  }
  console.log("dish rendered")

  return (
    <div className="dashboard-container">
      <TextField label="Search Recipes..." variant="outlined" fullWidth sx={{ mb: 2 }} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
      <Box sx={{ display: "flex", gap: 1, mb: 3, flexWrap: "wrap", alignItems: "center" }}>
        <Chip label={selectedCategory ? `Category: ${selectedCategory}` : "Filter"} clickable variant="outlined" onClick={openFilterMenu} />
        <Menu anchorEl={filterAnchor} open={!!filterAnchor} onClose={closeFilterMenu}>
          {allCategories.map((cat) => <MenuItem key={cat} onClick={() => { setSelectedCategory(cat); closeFilterMenu(); }}>{cat}</MenuItem>)}
        </Menu>
        <Chip label={sortOption === "newest" ? "Sort: Newest" : sortOption === "rating" ? "Sort: Top Rated" : "Sort"} clickable variant="outlined" onClick={openSortMenu} />
        <Menu anchorEl={sortAnchor} open={!!sortAnchor} onClose={closeSortMenu}>
          <MenuItem onClick={() => { setSortOption("newest"); closeSortMenu(); }}>Newest</MenuItem>
          <MenuItem onClick={() => { setSortOption("rating"); closeSortMenu(); }}>Highest Rated</MenuItem>
        </Menu>
        {(selectedCategory || sortOption) && <Chip label="Clear Filters" onClick={() => { setSelectedCategory(""); setSortOption(""); }} sx={{ fontWeight: 600, color: "#075f6a" }} />}
      </Box>
      {finalFilteredDishes.length ? (
        <Grid container spacing={3} className="grid-container">
          {finalFilteredDishes.map((dish) => (
            <Grid item xs={12} sm={6} md={3} key={dish.id}><DishCard dish={dish} /></Grid>
          ))}
        </Grid>
      ) : <p style={{ textAlign: "center", fontWeight: 600 }}>No dishes found.</p>}
    </div>
  );
};
export default Dashboard;

