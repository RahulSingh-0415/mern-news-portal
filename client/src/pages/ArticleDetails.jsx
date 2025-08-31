"use client"

import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import api from "../api.js"

export default function ArticleDetails() {
  const { id } = useParams()
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    ;(async () => {
      try {
        const { data } = await api.get(`/articles/${id}`)
        if (active) setArticle(data)
      } catch (e) {
        // no-op
      } finally {
        if (active) setLoading(false)
      }
    })()
    return () => {
      active = false
    }
  }, [id])

  if (loading) return <div className="center">Loading...</div>
  if (!article) return <div className="center">Not found</div>

  return (
    <article className="article">
      <h1>{article.title}</h1>
      <div className="muted">
        Published {new Date(article.publishedAt).toLocaleString()} • {article.author}
      </div>
      {article.imageUrl && (
        <img src={article.imageUrl || "/placeholder.svg"} alt={article.title} className="article-img" />
      )}
      <p className="lead">{article.summary}</p>
      <div className="content">{article.content}</div>
      {article.sourceUrl && (
        <p>
          <a href={article.sourceUrl} target="_blank" rel="noreferrer">
            Source
          </a>
        </p>
      )}
      {article.tags?.length ? <p className="muted">Tags: {article.tags.join(", ")}</p> : null}
    </article>
  )
}
