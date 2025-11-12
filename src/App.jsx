import { Route, Routes } from 'react-router-dom'
import { Suspense, lazy } from 'react'

import AuthRouteProtection from './HOC/AuthRouteProtection'
import ErrorBoundary from './Components/ErrorBoundary/ErrorBoundary'
import Footer from './Components/Footer/Footer'
import Header from './Components/Header/Header'
import './App.css'

const LazyAdminDashboard = lazy(() => import('./Pages/Admin/AdminDashboard'));
const LazyRatingPage = lazy(() => import('./Pages/Ratings/Ratings'));
const LazyUsersPage = lazy(() => import('./Pages/Users/Users'));
const LazyFavoritesPage = lazy(() => import('./Pages/Favourites/FavoritesPage'));
const LazyDashboard = lazy(() => import('./Pages/Dashboard/Dashboard'));
const LazyAddDishPage = lazy(() => import('./Pages/AddDish/AddDish'));
const LazyLogin = lazy(() => import('./Pages/Login/Login'));
const LazySignUp = lazy(() => import('./Pages/SignUp/SignUp'));
const ProtectedAddDish = AuthRouteProtection(LazyAddDishPage);
const ProtectedUsers = AuthRouteProtection(LazyUsersPage);
const ProtectedRatings = AuthRouteProtection(LazyRatingPage);
const ProtectedAdminDashboard = AuthRouteProtection(LazyAdminDashboard);
const ProtectedFavoritesPage = AuthRouteProtection(LazyFavoritesPage)

function App() {
  return (
    <div className="app-container">
      <ErrorBoundary>
        <Header />
        <main className="content">
        <Suspense fallback={<div style={{ textAlign: "center", padding: "50px" }}>Loading content...</div>}>
          <Routes>
          <Route path="/login" element={<LazyLogin />} />
          <Route path="/signup" element={<LazySignUp />} />
            <Route path="/" element={<LazyDashboard />} />
            <Route path="/add-dish" element={<ProtectedAddDish/>} />
            <Route path="/favourites" element={<ProtectedFavoritesPage />} />
            <Route path="/admin-panel" element={<ProtectedAdminDashboard />} />
            <Route path="/users" element={<ProtectedUsers />} />
            <Route path="/ratings" element={<ProtectedRatings />} />
          </Routes>
          </Suspense>

        </main>
        <Footer />
      </ErrorBoundary>
    </div>
  )
}

export default App
