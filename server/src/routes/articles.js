import express from "express"
import Article from "../models/Article.js"
import { auth, requireAdmin } from "../middleware/auth.js"
import { Server } from "http"

const router = express.Router()

// Public - list with optional search q
router.get("/", async (req, res) => {
  try {
    const { q } = req.query
    const filter = q
      ? {
          $or: [
            { title: { $regex: q, $options: "i" } },
            { summary: { $regex: q, $options: "i" } },
            { content: { $regex: q, $options: "i" } },
            { tags: { $in: [new RegExp(q, "i")] } },
          ],
        }
      : {}
    const articles = await Article.find(filter).sort({ publishedAt: -1 }).limit(100)
    res.json(articles)
  } catch (e) {
    res.status(500).json({ message: "Server error" })
  }
})

// Public - get one
router.get("/:id", async (req, res) => {
  try {
    const a = await Article.findById(req.params.id)
    if (!a) return res.status(404).json({ message: "Not found" })
    res.json(a)
  } catch (e) {
    res.status(400).json({ message: "Invalid id" })
  }
})

// Admin - create
router.post("/", auth, requireAdmin, async (req, res) => {
  try {
    console.log("from Server")
    console.log(req.body)
    const payload = { ...req.body, createdBy: req.user._id }

    console.log(payload);
    const a = await Article.create(payload)
    res.status(201).json(a)
} catch (e) {
  console.error("Article create error:", e);  // log the actual error
  res.status(400).json({ message: e.message, errors: e.errors });
}

})

// Admin - update
router.put("/:id", auth, requireAdmin, async (req, res) => {
  try {
    const a = await Article.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!a) return res.status(404).json({ message: "Not found" })
    res.json(a)
  } catch (e) {
    res.status(400).json({ message: "Invalid data" })
  }
})

// Admin - delete
router.delete("/:id", auth, requireAdmin, async (req, res) => {
  try {
    const a = await Article.findByIdAndDelete(req.params.id)
    if (!a) return res.status(404).json({ message: "Not found" })
    res.json({ message: "Deleted" })
  } catch (e) {
    res.status(400).json({ message: "Invalid id" })
  }
})

export default router
