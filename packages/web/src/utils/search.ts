import { type Maybe } from "graphql/jsutils/Maybe";

export const searchIMDB = (imdbId: string): string =>
  `https://www.imdb.com/title/${imdbId}`;

export const searchIMDBTitle = (title: string): string =>
  `https://www.imdb.com/find?q=${encodeURIComponent(title)}`;

export const searchTMDB = (title: string): string =>
  `https://www.themoviedb.org/search?query=${title.replaceAll(" ", "+")}`;

export const searchCommonSense = (title: string): string =>
  `https://www.commonsensemedia.org/movie-reviews/${title
    .replaceAll(" ", "-")
    .replaceAll(":", "")}`;

export const searchIMDBParentalGuide = (imdbId: string): string =>
  `https://www.imdb.com/title/${imdbId}/parentalguide`;

export const searchTorrent = (title: string): string =>
  `http://1337x.to/search/${title}/1/`;

export const searchStreaming = (
  title: string,
  searchUrl: Maybe<string>
): string => (searchUrl ?? "").replace("%s", encodeURI(title));
