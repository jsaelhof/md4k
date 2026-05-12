import { Lock, NoPoster, Poster, PosterLayout } from "./movie-poster.styles";
import { useEffect, useState, type ReactElement } from "react";
import { type Maybe } from "../../../../__generated__/graphql";
import { useTranslation } from "react-i18next";

export type MoviePosterProps = {
  // This only requires a few key props of a movie which allows other types like SearchResult to be used.
  movie: {
    title?: Maybe<string>;
    poster?: Maybe<string>;
    locked?: Maybe<boolean>;
  };
  height?: number;
  onClick?: () => void;
  noLock?: boolean;
  noRel?: boolean;
  variant?: "default" | "zoom";
  shadow?: boolean;
  onUpdateRequested?: () => void;
};

const MoviePoster = ({
  movie,
  height = 250,
  onClick,
  noLock = false,
  noRel = false,
  shadow = false,
  onUpdateRequested,
}: MoviePosterProps): ReactElement => {
  const { t } = useTranslation(["movie_poster"]);

  const isLocked = movie.locked ?? false;

  const [brokenPoster, setBrokenPoster] = useState(false);

  useEffect(() => {
    // When the movie poster value changes, reset the broken poster state so that the poster will try to render again.
    // If the updateMovie mutation was successful, the poster will no longer be broken but brokenPoster=true would prevent it from displaying the updated URL.
    setBrokenPoster(false);
  }, [movie.poster]);

  return (
    <PosterLayout
      $height={height}
      $noRel={noRel}
      $locked={isLocked && !noLock}
      aria-label={t("movie_poster:label", {
        title: movie.title ?? t("movie_poster:no_title"),
      })}
      onClick={onClick}
    >
      {/* Fallback if the poster is missing or a broken link */}
      <NoPoster
        data-testid="fallback"
        $shadow={shadow}
        $active={!!onClick}
        $height={height}
      >
        <div>{movie.title ? movie.title : t("movie_poster:no_title")}</div>
      </NoPoster>

      {movie.poster && !brokenPoster && (
        <Poster
          data-testid="poster"
          src={movie.poster}
          loading="lazy"
          $active={!!onClick}
          alt={`Poster for ${movie.title ?? "unknown movie"}`}
          onError={() => {
            setBrokenPoster(true);
            if (onUpdateRequested) onUpdateRequested(); // Ask the parent to trigger an update to see if a poster can be found.
          }}
        />
      )}

      {isLocked && !noLock && <Lock />}
    </PosterLayout>
  );
};

export default MoviePoster;
