import { Link } from "react-router-dom"

export default function ArticleCard({ article }) {
  return (
    <div className="card">
      {article.imageUrl ? (
        <img src={article.imageUrl || "/placeholder.svg"} alt={article.title} className="card-img" />
      ) : (
        <div className="card-img placeholder">No Image</div>
      )}
      <div className="card-body">
        <h3 className="card-title">{article.title}</h3>
        <p className="card-summary">{article.summary}</p>
        <div className="card-footer">
          <span className="muted">{new Date(article.publishedAt).toLocaleDateString()}</span>
          <Link className="btn btn-primary" to={`/article/${article._id}`}>
            Read
          </Link>
        </div>
      </div>
    </div>
  )
}
