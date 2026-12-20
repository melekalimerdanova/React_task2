import React from "react";
import "./Header.css";

export default function Header({ title, location, score }) {
  return (
    <section className="top-bar">
      <h1 className="cinema-heading">{title}</h1>
      <span className="cinema-meta">Address: {location}</span>
      <span className="cinema-meta">Rating: {score}</span>
    </section>
  );
}