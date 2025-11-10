import './App.css'
import ErrorBoundary from './Components/ErrorBoundary/ErrorBoundary'
import Footer from './Components/Footer/Footer'
import Header from './Components/Header/Header'
import Login from './Pages/Login/Login'
import SignUp from './Pages/SignUp/SignUp'
import { Route, Routes } from 'react-router-dom'
import AddDish from './Pages/AddDish/AddDish'
import Dashboard from './Pages/Dashboard/Dashboard'
import FavoritesPage from './Pages/Favourites/FavoritesPage'
import AuthRouteProtection from './HOC/AuthRouteProtection'
import AdminDashboard from './Pages/Admin/AdminDashboard'
import Users from './Pages/Users/Users'
import Ratings from './Pages/Ratings/Ratings'
import { Suspense, lazy } from 'react'

const LazyAdminDashboard = lazy(() => import('./Pages/Admin/AdminDashboard'));
const ProtectedAddDish = AuthRouteProtection(AddDish);
const ProtectedUsers = AuthRouteProtection(Users);
const ProtectedRatings = AuthRouteProtection(Ratings);
const ProtectedAdminDashboard = AuthRouteProtection(LazyAdminDashboard);
const ProtectedFavoritesPage = AuthRouteProtection(FavoritesPage)


function App() {
  return (
    <div className="app-container">
      <ErrorBoundary>
        <Header />
        {/* <DishCard/> */}
        <main className="content">
        <Suspense fallback={<div style={{ textAlign: "center", padding: "50px" }}>Loading content...</div>}>
          <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
            <Route path="/" element={<Dashboard />} />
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
