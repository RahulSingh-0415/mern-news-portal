"use client"

import { useEffect, useState } from "react"
import api from "../api.js"
import ArticleCard from "../components/ArticleCard.jsx"

export default function Home() {
  const [q, setQ] = useState("")
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let active = true
    const fetchData = async () => {
      setLoading(true)
      try {
        const params = q ? { q } : {}
        const { data } = await api.get("/articles", { params })
        if (active) setArticles(data)
      } catch (e) {
        // no-op
      } finally {
        if (active) setLoading(false)
      }
    }
    const t = setTimeout(fetchData, 350)
    return () => {
      active = false
      clearTimeout(t)
    }
  }, [q])

  return (
    <div>
      <div className="searchbar">
        <input type="text" placeholder="Search news..." value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      {loading ? (
        <div className="center">Loading...</div>
      ) : (
        <div className="grid">
          {articles.map((a) => (
            <ArticleCard key={a._id} article={a} />
          ))}
        </div>
      )}
    </div>
  )
}
