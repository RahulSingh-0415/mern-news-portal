import express from "express"
import cors from "cors"
import helmet from "helmet"
import morgan from "morgan"
import mongoose from "mongoose"
import dotenv from "dotenv"

import authRoutes from "./routes/auth.js"
import articleRoutes from "./routes/articles.js"

dotenv.config()

const app = express()

app.use(helmet())
app.use(express.json())
app.use(morgan("dev"))

const allowedOrigin = process.env?.CLIENT_URL || "http://localhost:5173"
app.use(
  cors({
    origin: allowedOrigin,
    credentials: true,
  }),
)

// Healthcheck
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() })
})

app.use("/api/auth", authRoutes)
app.use("/api/articles", articleRoutes)

const PORT = process.env?.PORT || 5000

async function start() {
  try {
    const uri = process.env.MONGO_URI
    if (!uri) throw new Error("MONGO_URI missing")
    await mongoose.connect(uri, { dbName: uri.split("/").pop() })
    console.log("[server] MongoDB connected")
    app.listen(PORT, () => console.log(`[server] listening on ${PORT}`))
  } catch (err) {
    console.error("[server] failed to start:", err.message)
    process.exit(1)
  }
}

start()
