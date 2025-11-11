import { useQuery } from "@tanstack/react-query";
import api from "../utils/api";

const fetchPopularMovies = () => {
  return api.get(`/movie/popular`);
};

export const usePopularMoviesQuery = () => {
  return useQuery({
    queryKey: ["movie-popular"],
    queryFn: fetchPopularMovies,
    select: (result) => result.data,
  });
};

const fetchMovieGenreList = () => {
  return api.get(`/genre/movie/list`);
};

export const useMovieGenreListQuery = () => {
  return useQuery({
    queryKey: ["movie-genre"],
    queryFn: fetchMovieGenreList,
    select: (result) => result.data.genres,
  });
};

const fetchTopRatedMovies = () => {
  return api.get(`/movie/top_rated`);
};

export const useTopRatedMoviesQuery = () => {
  return useQuery({
    queryKey: ["movie-toprated"],
    queryFn: fetchTopRatedMovies,
    select: (result) => result.data,
  });
};

const fetchNowPlayingMovies = () => {
  return api.get(`/movie/now_playing`);
};

export const useNowPlayingMoviesQuery = () => {
  return useQuery({
    queryKey: ["movie-nowplaying"],
    queryFn: fetchNowPlayingMovies,
    select: (result) => result.data,
  });
};

const fetchUpcomingMovies = () => {
  return api.get(`/movie/upcoming`);
};

export const useUpcomingMoviesQuery = () => {
  return useQuery({
    queryKey: ["movie-upcoming"],
    queryFn: fetchUpcomingMovies,
    select: (result) => result.data,
  });
};

const fetchMovieDetails = (movieId) => {
  return api.get(`/movie/${movieId}`, {
    params: { append_to_response: "release_dates" },
  });
};

export const useMovieDetailsQuery = (movieId) => {
  return useQuery({
    queryKey: ["movie-details", movieId],
    queryFn: () => fetchMovieDetails(movieId),
    select: (result) => result.data,
    enabled: !!movieId,
  });
};
