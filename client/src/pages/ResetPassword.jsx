"use client"

import { useSearchParams, useNavigate } from "react-router-dom"
import { useState } from "react"
import api from "../api.js"

export default function ResetPassword() {
  const [params] = useSearchParams()
  const uid = params.get("uid")
  const token = params.get("token")
  const [pw, setPw] = useState("")
  const [msg, setMsg] = useState("")
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMsg("")
    try {
      await api.post("/auth/reset-password", { uid, token, newPassword: pw })
      setMsg("Password updated. You can now sign in.")
      setTimeout(() => navigate("/login"), 1200)
    } catch (e) {
      setMsg(e.response?.data?.message || "Failed to reset password")
    } finally {
      setLoading(false)
    }
  }

  if (!uid || !token) {
    return <div className="center">Invalid reset link</div>
  }

  return (
    <div className="auth-card">
      <h2>Reset Password</h2>
      <form onSubmit={onSubmit} className="form">
        <label>
          New Password
          <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} required />
        </label>
        <button className="btn btn-primary" disabled={loading}>
          {loading ? "..." : "Reset Password"}
        </button>
      </form>
      {msg && <div className="muted">{msg}</div>}
    </div>
  )
}
