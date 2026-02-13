import React, { useEffect, useState } from "react";
import "../CountPage.css";

const MovieCard = ({ movie }) => {

  const getTimeLeft = () => {
    const now = new Date().getTime();
    const releaseTime = new Date(movie.release).getTime();
    const diff = releaseTime - now;

    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(getTimeLeft());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, [movie.release]);

  return (
    <div className="movie-card">

      <div
        className="poster"
        style={{
          backgroundImage: `url(${movie.poster})`
        }}
      />

      <div className="movie-info">

        <h2>{movie.name}</h2>

        {movie.cast && (
          <p className="cast">🎭 Cast: {movie.cast}</p>
        )}

        {movie.crew && (
          <p className="crew">🎬 Crew: {movie.crew}</p>
        )}

        <div className="countdown">

          <div>
            <span>{timeLeft.days}</span>
            Days
          </div>

          <div>
            <span>{timeLeft.hours}</span>
            Hours
          </div>

          <div>
            <span>{timeLeft.minutes}</span>
            Min
          </div>

          <div>
            <span>{timeLeft.seconds}</span>
            Sec
          </div>

        </div>

      </div>
    </div>
  );
};

export default MovieCard;
