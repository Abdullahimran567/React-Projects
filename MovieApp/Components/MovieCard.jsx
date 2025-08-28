import React, { useState } from "react";
import { MovieInfo } from "./MovieInfo";

export const MovieCard = ({
  movie: { title, vote_average, poster_path, release_date, original_language },

  movie,
}) => {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className="movie-card flex flex-col h-full">
      <img
        src={
          poster_path
            ? `https://image.tmdb.org/t/p/w500/${poster_path}`
            : "https://placehold.co/500x750/000000/FFFFFF?text=No+Image"
        }
        alt={title || "Movie Poster"}
        className="w-full h-auto object-cover rounded-md"
      />

      <div className="mt-4 flex flex-col p-4 flex-grow">
        <div className="flex-grow">
          <h3 className="text-lg font-bold truncate text-white">{title}</h3>
          <div className="content flex items-center text-sm text-gray-400 mt-2">
            <div className="rating flex items-center">
              <img src="./Star.svg" alt="Star icon" className="w-4 h-4 mr-1" />
              <p>{vote_average ? vote_average.toFixed(1) : "N/A"}</p>
            </div>
            <span className="mx-2">•</span>
            <p className="lang uppercase">{original_language}</p>
            <span className="mx-2">•</span>
            <p className="year">
              {release_date ? release_date.split("-")[0] : "N/A"}
            </p>
          </div>
        </div>
        <div className="mt-4 flex justify-center">
          <button
            onClick={() => setShowInfo(true)}
            className="text-white border-2 border-white rounded-2xl w-2/5 h-8 hover:bg-white hover:text-black transition-colors duration-200"
          >
            info
          </button>
        </div>
      </div>

      {showInfo && (
        <MovieInfo
          movie={movie}
          onClose={() => {
            setShowInfo(false);
          }}
        />
      )}
    </div>
  );
};
