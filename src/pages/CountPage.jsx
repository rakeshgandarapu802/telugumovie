import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import MovieCard from "../components/MovieCard";
import "../CountPage.css";

const CountPage = () => {

  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);

  const fetchMovies = () => {
    const storedMovies = JSON.parse(localStorage.getItem("movies")) || [];

    // Sort by nearest release date
    const sortedMovies = [...storedMovies].sort(
      (a, b) => new Date(a.release) - new Date(b.release)
    );

    setMovies(sortedMovies);
  };

  useEffect(() => {
    fetchMovies();

    // Refresh when admin updates movies
    window.addEventListener("storage", fetchMovies);

    return () => {
      window.removeEventListener("storage", fetchMovies);
    };
  }, []);

  return (
    <div className="site-container">

      <div className="top-bar">
        <h1 className="site-title">🎬 Telugu Movie Release Countdown</h1>

        <button
          className="admin-btn"
          onClick={() => navigate("/admin")}
        >
          Admin Panel
        </button>
      </div>

      <div className="movie-grid">

        {movies.length === 0 && (
          <p className="empty-text">No movies added yet</p>
        )}

        {movies.map((movie, index) => (
          <MovieCard key={index} movie={movie} />
        ))}

      </div>
    </div>
  );
};

export default CountPage;
