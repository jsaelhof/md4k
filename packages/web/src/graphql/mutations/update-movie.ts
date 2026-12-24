import { gql, useMutation } from "@apollo/client";
import { isToday, isValid, parseISO } from "date-fns";
import { useEffect } from "react";
import {
  type Movie,
  type UpdateMovieMutation,
  type UpdateMovieMutationVariables,
} from "../../__generated__/graphql";

export const UPDATE_MOVIE = gql`
  mutation UpdateMovie($movieId: ID!, $list: String!) {
    updateMovie(movieId: $movieId, list: $list) {
      id
      source
      poster
      ratings {
        id
        IMDB
        ROTTEN_TOMATOES
        METACRITIC
      }
      fiveStarRating
    }
  }
`;

export const useUpdateMovie = (movie: Movie, shouldUpdate: boolean) => {
  const [updateMovie, status] = useMutation<
    UpdateMovieMutation,
    UpdateMovieMutationVariables
  >(UPDATE_MOVIE);

  const lastUpdatedString = localStorage.getItem(`lastUpdated_${movie.id}`);
  const lastUpdated = lastUpdatedString ? parseISO(lastUpdatedString) : null;

  useEffect(() => {
    // A movie must have an imdbID to pull ratings.
    // Update at most once per calendar day per movie (localStorage) to avoid spamming third-party APIs.
    // Run when there is no stored date yet, the stored value is not a valid date, or it is not from today.

    const allowUpdate =
      !lastUpdated || !isValid(lastUpdated) || !isToday(lastUpdated);

    if (movie.imdbID && movie.list && shouldUpdate && allowUpdate) {
      updateMovie({
        variables: {
          movieId: movie.id,
          list: movie.list,
        },
        optimisticResponse: {
          updateMovie: {
            ...movie,
            __typename: "Movie",
          },
        },
      });

      // Set this because we've sent a request.
      // Regardless of whether it ends up updating or not, we don't want to keep spamming
      // because the result is not going to change.
      localStorage.setItem(`lastUpdated_${movie.id}`, new Date().toISOString());
    }
  }, [shouldUpdate, lastUpdated, movie, updateMovie]);

  return status;
};
