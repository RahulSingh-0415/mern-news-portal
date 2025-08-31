"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import api from "../../api.js"

export default function NewArticle() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    title: "",
    summary: "",
    content: "",
    imageUrl: "",
    sourceUrl: "",
    tags: "",
    author: "",
  })
  const [error, setError] = useState("")

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  const onSubmit = async (e) => {
    e.preventDefault()
    setError("")
    try {
      const payload = { ...form, tags: form.tags ? form.tags.split(",").map((t) => t.trim()) : [] }
      console.log(payload);
      await api.post("/articles", payload)
      navigate("/admin")
    } catch (e) {
      setError(e.response?.data?.message || "Failed to create")
    }
  }

  return (
    <div className="auth-card">
      <h2>New Article</h2>
      <form className="form" onSubmit={onSubmit}>
        <label>
          Title
          <input value={form.title} onChange={(e) => update("title", e.target.value)} required />
        </label>
        <label>
          Summary
          <textarea value={form.summary} onChange={(e) => update("summary", e.target.value)} required />
        </label>
        <label>
          Content
          <textarea value={form.content} onChange={(e) => update("content", e.target.value)} required rows={10} />
        </label>
        <label>
          Image URL
          <input value={form.imageUrl} onChange={(e) => update("imageUrl", e.target.value)} />
        </label>
        <label>
          Source URL
          <input value={form.sourceUrl} onChange={(e) => update("sourceUrl", e.target.value)} />
        </label>
        <label>
          Tags (comma separated)
          <input value={form.tags} onChange={(e) => update("tags", e.target.value)} />
        </label>
        <label>
          Author
          <input value={form.author} onChange={(e) => update("author", e.target.value)} />
        </label>
        {error && <div className="error">{error}</div>}
        <button className="btn btn-primary">Create</button>
      </form>
    </div>
  )
}
