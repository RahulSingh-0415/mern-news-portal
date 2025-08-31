import express from "express"
import jwt from "jsonwebtoken"
import crypto from "crypto"
import User from "../models/User.js"
import PasswordResetToken from "../models/PasswordResetToken.js"
import { sendEmail } from "../utils/sendEmail.js"

const router = express.Router()

function createToken(user) {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" })
}

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body
    if (!name || !email || !password) return res.status(400).json({ message: "Missing fields" })
    const exists = await User.findOne({ email })
    if (exists) return res.status(400).json({ message: "Email already registered" })
    const user = await User.create({ name, email, password })
    const token = createToken(user)
    res.status(201).json({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    })
  } catch (e) {
    res.status(500).json({ message: "Server error" })
  }
})

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email })
    if (!user) return res.status(400).json({ message: "Invalid credentials" })
    const ok = await user.comparePassword(password)
    if (!ok) return res.status(400).json({ message: "Invalid credentials" })
    const token = createToken(user)
    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    })
  } catch (e) {
    res.status(500).json({ message: "Server error" })
  }
})

router.post("/forgot-password", async (req, res) => {
  try {
    const { email } = req.body
    const user = await User.findOne({ email })
    if (!user) return res.json({ message: "If the email exists, a reset link will be sent." })

    const tokenString = crypto.randomBytes(32).toString("hex")
    const expiresAt = new Date(Date.now() + 1000 * 60 * 15) // 15 min

    await PasswordResetToken.deleteMany({ userId: user._id })
    await PasswordResetToken.create({ userId: user._id, token: tokenString, expiresAt })

    const resetUrlBase = process.env.CLIENT_URL || "http://localhost:5173"
    const link = `${resetUrlBase}/reset-password?token=${tokenString}&uid=${user._id}`

    await sendEmail({
      to: user.email,
      subject: "Reset your password",
      html: `<p>Hello ${user.name},</p><p>Click the link to reset your password:</p><p><a href="${link}">${link}</a></p><p>This link expires in 15 minutes.</p>`,
    })

    res.json({ message: "If the email exists, a reset link will be sent." })
  } catch (e) {
    res.status(500).json({ message: "Server error" })
  }
})

router.post("/reset-password", async (req, res) => {
  try {
    const { uid, token, newPassword } = req.body
    if (!uid || !token || !newPassword) return res.status(400).json({ message: "Missing fields" })
    const prt = await PasswordResetToken.findOne({ userId: uid, token })
    if (!prt || prt.expiresAt < new Date()) {
      return res.status(400).json({ message: "Invalid or expired token" })
    }
    const user = await User.findById(uid)
    if (!user) return res.status(400).json({ message: "Invalid user" })
    user.password = newPassword
    await user.save()
    await PasswordResetToken.deleteMany({ userId: uid })
    res.json({ message: "Password updated" })
  } catch (e) {
    res.status(500).json({ message: "Server error" })
  }
})

export default router
