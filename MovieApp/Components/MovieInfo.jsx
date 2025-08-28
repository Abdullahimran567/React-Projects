import React, { useEffect, useState } from "react";

const API_BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMBD_API_KEY;
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/";
const BACKDROP_SIZE = "w1280";
const POSTER_SIZE = "w500";

export function MovieInfo({ movie, onClose }) {
  const [movieDetails, setMovieDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_OPTIONS = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${API_KEY}`,
    },
  };

  useEffect(() => {
    const fetchDetails = async () => {
      if (!movie || !movie.id) {
        setError("No movie ID provided for details.");
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `${API_BASE_URL}/movie/${movie.id}`,
          API_OPTIONS
        );
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        setMovieDetails(await response.json());
      } catch (err) {
        setError("Failed to load movie details.");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDetails();
  }, [movie]);

  const formatNumber = (num) => {
    if (num === 0 || !num) return "No Details";
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(num);
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-blue-950/70 backdrop-blur-sm text-white text-2xl">
        Loading movie details...
      </div>
    );
  }

  if (error) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-red-900/70 backdrop-blur-sm text-white text-2xl">
        Error: {error}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white hover:text-red-200 text-3xl font-light leading-none"
          aria-label="Close"
        >
          &times;
        </button>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center"
      style={{
        backgroundImage: `url('./BG.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="h-full w-full flex items-center justify-center p-4">
        <div className="relative bg-gradient-to-br from-blue-950 to-indigo-950 rounded-3xl shadow-2xl w-full max-w-5xl text-white h-[90vh] flex flex-col border border-indigo-700">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white hover:text-blue-300 transition-colors duration-200 text-3xl z-10 font-light leading-none"
            aria-label="Close"
          >
            &times;
          </button>

          <div className="flex p-6 pt-12 shrink-0 border-b border-indigo-800/50">
            <div className="titleninfno w-2/3 flex flex-col pr-4">
              <h2 className="text-4xl font-extrabold text-blue-100 mb-2">
                {movie?.title}
              </h2>
              <div className="text-lg text-blue-300 font-medium space-x-2">
                <span>{movie?.release_date?.substring(0, 4)}</span>
                <span className="text-blue-500">•</span>
                <span className="px-2 py-0.5 bg-blue-700/50 rounded-full text-xs font-semibold">
                  {movie?.adult ? "18+" : "PG-13"}
                </span>
                <span className="text-blue-500">•</span>
                <span>
                  {movieDetails?.runtime && `${movieDetails.runtime}m`}
                </span>
              </div>
            </div>
            <div className="rating w-1/3 flex gap-2 justify-end items-start">
              <div className="bg-blue-800/70 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2 border border-blue-600">
                <img
                  src="./Star.svg"
                  alt="Rating star"
                  className="w-5 h-5 text-yellow-400"
                />
                <p className="text-xl font-bold text-yellow-300">
                  {movie?.vote_average?.toFixed(1)}
                  <span className="text-sm font-normal text-blue-300">/10</span>
                </p>
              </div>
            </div>
          </div>

          <div className="flex h-1/2 gap-4 p-6">
            <div className="w-[40%] h-full rounded-2xl overflow-hidden shadow-xl border-4 border-indigo-700">
              {movie?.poster_path && (
                <img
                  src={`${IMAGE_BASE_URL}${POSTER_SIZE}${movie.poster_path}`}
                  alt={`${movie.title} poster`}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://placehold.co/500x750/000000/FFFFFF?text=No+Poster";
                  }}
                />
              )}
            </div>
            <div className="w-[60%] h-full rounded-2xl overflow-hidden shadow-xl border-4 border-indigo-700">
              {movie?.backdrop_path && (
                <img
                  src={`${IMAGE_BASE_URL}${BACKDROP_SIZE}${movie.backdrop_path}`}
                  alt={`${movie.title} backdrop`}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://placehold.co/1280x720/000000/FFFFFF?text=No+Backdrop";
                  }}
                />
              )}
            </div>
          </div>

          <div className="bg-blue-950/80 backdrop-blur-sm p-6 flex-1 overflow-y-auto flex flex-col gap-4 rounded-b-3xl">
            <div className="flex flex-col gap-4">
              <div className="flex items-center">
                <div className="w-[30%] text-blue-300 font-semibold">
                  Genres
                </div>
                <div className="w-[70%] text-white font-medium">
                  {movieDetails?.genres?.map((genre) => genre.name).join(", ")}
                </div>
              </div>

              <div className="flex">
                <div className="w-[30%] text-blue-300 font-semibold">
                  Overview
                </div>
                <div className="w-[70%] text-gray-200 leading-relaxed text-sm">
                  {movieDetails?.overview}
                </div>
              </div>

              <div className="flex items-center">
                <div className="w-[30%] text-blue-300 font-semibold">
                  Release Date
                </div>
                <div className="w-[70%] text-white font-medium">
                  {movieDetails?.release_date}
                </div>
              </div>

              <div className="flex items-center">
                <div className="w-[30%] text-blue-300 font-semibold">
                  Status
                </div>
                <div className="w-[70%] text-white font-medium">
                  {movieDetails?.status}
                </div>
              </div>

              <div className="flex items-center">
                <div className="w-[30%] text-blue-300 font-semibold">
                  Language
                </div>
                <div className="w-[70%] text-white font-medium">
                  {movieDetails?.spoken_languages
                    ?.map((lang) => lang.english_name)
                    .join(", ")}
                </div>
              </div>

              <div className="flex items-center">
                <div className="w-[30%] text-blue-300 font-semibold">
                  Budget
                </div>
                <div className="w-[70%] text-white font-medium">
                  {formatNumber(movieDetails?.budget)}
                </div>
              </div>

              <div className="flex items-center">
                <div className="w-[30%] text-blue-300 font-semibold">
                  Revenue
                </div>
                <div className="w-[70%] text-white font-medium">
                  {formatNumber(movieDetails?.revenue)}
                </div>
              </div>

              {movieDetails?.tagline && (
                <div className="flex items-center">
                  <div className="w-[30%] text-blue-300 font-semibold">
                    Tagline
                  </div>
                  <div className="w-[70%] italic text-gray-400 font-light">
                    "{movieDetails?.tagline}"
                  </div>
                </div>
              )}

              <div className="flex">
                <div className="w-[30%] text-blue-300 font-semibold">
                  Production Companies
                </div>
                <div className="w-[70%] text-white font-medium">
                  {movieDetails?.production_companies
                    ?.map((a) => a.name)
                    .join(", ")}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
