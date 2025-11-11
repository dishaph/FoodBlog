# FoodBlog
Dynamic Food Catalogue Application  
A modern **React + Redux** food blogging platform that allows users to browse, search, and manage a catalogue of food recipes.  
It includes authentication, role-based access control, and user-specific features like favorites, ratings, and preference-specific blogs.  
Built for food enthusiasts who love to discover and share recipes.

---

# Preview

FoodBlog Screenshot attached in ./src/assets

---

# Features
User Authentication: Secure Sign-up and Login using localStorage and sessionStorage for persistence.

Higher-Order Component (HOC): Used to enforce the Protected routes requirement by checking the user's authentication status before rendering a protected page.

Role-Based Access Control (RBAC): Separate dashboards and permissions for Standard Users and Admins.

Dynamic Catalogue: Recipes can be searched, filtered by category, and sorted by rating or newest date.

Personalized Catalogue: Different users see different catalogues based on the preferences selected by the user during signup.

Reusable Components: Created Card, Dialog, and Chart components that can be reused throughout the project, for example, how we use Card to display dishes.

Favorites System: Users can save recipes to their personal favorites list.

Rating System: Users can rate dishes or update them, contributing to the dish's average rating.

Delete System: Users can only delete a post created by them, with permission restrictions if created by another user. The admin has access to delete any post created by anyone.

Responsive UI: The UI (color and font themes) is consistent across the platform. The components are responsive with the help of Material UI.

Redux State Management: Successfully implemented Redux Toolkit for state management and integrated localStorage and sessionStorage for persistence.

 **Slice**                    **Purpose**                                                 

 authSlice                    Manages the user session and handles login/signup user state.                  
 dishesSlice                  Stores and manages the main catalogue of food dishes and their ratings.                        
 favoritesSlice               Manages which dishes each user has marked as favorite (user-specific favorites).
 usersSlice                   Handles the list of all registered users and their related details.                 

---

# Usage

Login or Sign up to create a personal account.  
Add a dish with name, summary, categories, image, and recipe details.  
Delete a dish if you are the creator of the post or an admin.  
Rate dishes (1–5 stars) and see average ratings update.  
Mark dishes as favorites and view them under your Favorites page.  
Search, filter, and sort through the dashboard.  
Admin Panel: Allows seeing details of users, ratings, and viewing statistics of the entire activity on the platform.

---

# Tech Stack

 **Technology**              **Purpose**  

 **React**                -   Frontend framework  
 **Redux Toolkit**        -   State management  
 **React-Redux**          -   Connect Redux to components  
 **Material UI (MUI)**    -   UI components  
 **LocalStorage**         -   Persistent data storage  
 **Vite**                 -   Build tools  
 **React Router**         -   Navigation between pages  

---

# Data Storage
All data (users, dishes, favorites, ratings) is currently stored in LocalStorage.

---

# Installation

**Clone the repo**
```bash
git clone https://github.com/dishaph/FoodBlog.git
cd foodblogshare
npm install
npm run dev

---

# Project Structure
src/
├── assets/
├── Components/
│   ├── AdminComponents/
├── HOC/
├── Hooks/
├── Pages/
├── Redux/
│   ├── Slices/
│   └── store.js
├── Style/
├── App.jsx
└── main.jsx
