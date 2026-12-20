import React from "react";
import "./MovieList.css";
import MovieCard from "./MovieCard";

export default function MovieList({ films }) {
  let indexNum = 0;

  return (
    <section className="films-wrapper">
      <h1 className="section-heading">Films in Cinema</h1>

      <div className="films-grid">
        {films.length === 0 ? (
          <h2>No films available</h2>
        ) : (
          films.map((film) => {
            return <MovieCard key={++indexNum} item={film} order={indexNum} />;
          })
        )}
      </div>
    </section>
  );
}