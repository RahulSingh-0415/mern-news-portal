"use client"

import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import api from "../../api.js"

export default function AdminDashboard() {
  const [q, setQ] = useState("")
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const load = async () => {
    setLoading(true)
    setError("")
    try {
      const params = q ? { q } : {}
      const { data } = await api.get("/articles", { params })
      setArticles(data)
    } catch (e) {
      setError("Failed to load articles")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const t = setTimeout(load, 300)
    return () => clearTimeout(t)
  }, [q])

  const onDelete = async (id) => {
    if (!confirm("Delete this article?")) return
    try {
      await api.delete(`/articles/${id}`)
      await load()
    } catch (e) {
      alert("Failed to delete")
    }
  }

  return (
    <div>
      <div className="admin-header">
        <h2>Admin - Articles</h2>
        <Link className="btn btn-primary" to="/admin/new">
          New Article
        </Link>
      </div>
      <div className="searchbar">
        <input placeholder="Search..." value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      {loading ? <div className="center">Loading...</div> : null}
      {error ? <div className="error">{error}</div> : null}
      <table className="table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {articles.map((a) => (
            <tr key={a._id}>
              <td>{a.title}</td>
              <td>{new Date(a.publishedAt).toLocaleString()}</td>
              <td className="actions">
                <Link className="btn btn-secondary" to={`/admin/edit/${a._id}`}>
                  Edit
                </Link>
                <button className="btn btn-danger" onClick={() => onDelete(a._id)}>
                  Delete
                </button>
                <Link className="btn" to={`/article/${a._id}`}>
                  View
                </Link>
              </td>
            </tr>
          ))}
          {!articles.length && !loading && (
            <tr>
              <td colSpan="3">No articles</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
