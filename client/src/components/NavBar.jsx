"use client"

import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext.jsx"

export default function NavBar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const onLogout = () => {
    logout()
    navigate("/")
  }

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link className="brand" to="/">
          News Portal
        </Link>
        <nav className="nav-links">
          <Link to="/">Home</Link>
          {user?.role === "admin" && <Link to="/admin">Admin</Link>}
          {!user ? (
            <>
              <Link to="/login">Sign In</Link>
              <Link to="/register">Sign Up</Link>
            </>
          ) : (
            <button className="btn btn-secondary" onClick={onLogout}>
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  )
}
