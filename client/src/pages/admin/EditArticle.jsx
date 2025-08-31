"use client"

import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import api from "../../api.js"

export default function EditArticle() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState(null)
  const [error, setError] = useState("")

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  useEffect(() => {
    ;(async () => {
      try {
        const { data } = await api.get(`/articles/${id}`)
        setForm({
          title: data.title,
          summary: data.summary,
          content: data.content,
          imageUrl: data.imageUrl || "",
          sourceUrl: data.sourceUrl || "",
          tags: (data.tags || []).join(", "),
          author: data.author || "",
        })
      } catch {
        setError("Failed to load article")
      }
    })()
  }, [id])

  const onSubmit = async (e) => {
    e.preventDefault()
    setError("")
    try {
      const payload = { ...form, tags: form.tags ? form.tags.split(",").map((t) => t.trim()) : [] }
      await api.put(`/articles/${id}`, payload)
      navigate("/admin")
    } catch (e) {
      setError(e.response?.data?.message || "Failed to update")
    }
  }

  if (!form) return <div className="center">Loading...</div>

  return (
    <div className="auth-card">
      <h2>Edit Article</h2>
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
        <button className="btn btn-primary">Save</button>
      </form>
    </div>
  )
}
