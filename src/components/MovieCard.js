import React from "react";
import "./MovieCard.css";

export default function MovieCard({ item, order }) {
  const posterStyle = {
    width: "220px",
    height: "300px",
    borderRadius: "16px",
    border: item.imdb >= 7 ? "3px solid #f48fb1" : "3px solid #7d6d8a",
  };

  return (
    <div className="film-card">
      <div className="poster-area">
        <img style={posterStyle} src={item.img} alt={item.name} />
        <span className="film-order">#{order}</span>
        {item.imdb >= 7 && <span className="popular-label">HIT</span>}
      </div>

      <h2 className="film-title">{item.name}</h2>
      <h3 className="film-category">{item.genre}</h3>

      <div className="film-detail">Director: {item.rejissor}</div>
      <div className="film-detail">
        IMDB: {item.imdb} | Budget: {item.finance}M$
      </div>
      <div className="film-detail">{item.description}</div>
    </div>
  );
}