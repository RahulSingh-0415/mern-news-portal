"use client"

import { useState } from "react"
import api from "../api.js"

export default function ForgotPassword() {
  const [email, setEmail] = useState("")
  const [msg, setMsg] = useState("")
  const [loading, setLoading] = useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMsg("")
    try {
      await api.post("/auth/forgot-password", { email })
      setMsg("If the email exists, a reset link will be sent.")
    } catch {
      setMsg("If the email exists, a reset link will be sent.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-card">
      <h2>Forgot Password</h2>
      <form onSubmit={onSubmit} className="form">
        <label>
          Email
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
        </label>
        <button className="btn btn-primary" disabled={loading}>
          {loading ? "..." : "Send Reset Link"}
        </button>
      </form>
      {msg && <div className="success">{msg}</div>}
    </div>
  )
}
