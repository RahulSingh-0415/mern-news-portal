"use client"

import { useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import api from "../api.js"
import { useAuth } from "../context/AuthContext.jsx"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || "/"

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    try {
      const { data } = await api.post("/auth/login", { email, password })
      login(data)
      navigate(from, { replace: true })
    } catch (e) {
      setError(e.response?.data?.message || "Login failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-card">
      <h2>Sign In</h2>
      <form onSubmit={onSubmit} className="form">
        <label>
          Email
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
        </label>
        <label>
          Password
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />
        </label>
        {error && <div className="error">{error}</div>}
        <button className="btn btn-primary" disabled={loading}>
          {loading ? "..." : "Sign In"}
        </button>
      </form>
      <div className="muted">
        {/* <Link to="/forgot-password">Forgot password?</Link> */}
      </div>
      <div className="muted">
        No account? <Link to="/register">Sign Up</Link>
      </div>
    </div>
  )
}
