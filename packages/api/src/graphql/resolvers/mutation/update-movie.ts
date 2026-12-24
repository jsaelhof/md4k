import { convertOmdbRatings } from "../../../utils/convert-omdb-ratings.js";
import { shouldUpdateSource } from "./utils/should-update-source.js";
import { toSubscribedSources } from "../utils/to-subscribed-sources.js";
import { type MutationResolvers } from "../../../__generated__/graphql.js";
import { type Movie } from "../../types/db.types.js";

export const updateMovie: MutationResolvers["updateMovie"] = async (
  parent,
  { movieId, list },
  { db, dataSources }
) => {
  // Get the movie from my DB
  const movie = await db.collection<Movie>(list).findOne({ id: movieId });

  if (!movie) throw new Error(`Error updating movie: ${movieId}`);

  let update: Pick<Movie, "ratings" | "source" | "poster" | "editedOn"> | null =
    null;

  // If it has an imdbID, update it. If not, just pass back the input movie data
  if (movie.imdbID) {
    // fetch the latest ratings
    const { Response, Ratings, Poster } = await dataSources.OMDB.getMovie(
      movie.imdbID
    );
    const shouldUpdateRatings = Response === "True";

    // fetch the latest provider info
    const providerData = await dataSources.TMDB.getProvider(movie.imdbID);
    const updatedSource = shouldUpdateSource(
      // @ts-expect-error FIX_ME Bad Type - need Enum
      movie.source,
      toSubscribedSources(providerData)
    );

    // Update the poster if this movie doesn't have one set or the URL has been updated.
    //
    // NOTE: This is intended to solve the issue of movie poster URLs becoming 404 some time after the movie is added.
    // This solution may end up refreshing posters more often than I'd like but the only other option is for the
    // server to actually try fetching the poster and testing if it's 404. This is a lot simpler.
    const updatePoster =
      Poster && Poster !== "N/A" && movie.poster !== Poster ? Poster : null;

    if (shouldUpdateRatings || updatedSource || updatePoster) {
      // If anything should update, build an update object
      // Build an update for my DB with the latest data and an updated editedOn value
      update = {
        ratings: {
          ...movie.ratings,
          ...(shouldUpdateRatings && Ratings && convertOmdbRatings(Ratings)),
        },
        ...(updatedSource && { source: updatedSource }),
        ...(updatePoster && { poster: updatePoster }),
        editedOn: new Date().toISOString(),
      };
    }
  }

  if (update) {
    // Update my DB and get the updated document
    const value = await db.collection<Movie>(list).findOneAndUpdate(
      {
        id: movie.id,
      },
      {
        $set: update,
      },
      {
        returnDocument: "after",
      }
    );

    if (value !== null) {
      return value;
    } else {
      throw new Error(`Error updating movie: ${movie.title}`);
    }
  } else {
    // If there was no update generated, just return back the original movie data with no change
    return movie;
  }
};
