"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import api from "../api.js"
import { useAuth } from "../context/AuthContext.jsx"

export default function Register() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    try {
      const { data } = await api.post("/auth/register", { name, email, password })
      login(data)
      navigate("/")
    } catch (e) {
      setError(e.response?.data?.message || "Registration failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-card">
      <h2>Sign Up</h2>
      <form onSubmit={onSubmit} className="form">
        <label>
          Name
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </label>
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
          {loading ? "..." : "Create account"}
        </button>
      </form>
      <div className="muted">
        Already have an account? <Link to="/login">Sign In</Link>
      </div>
    </div>
  )
}
