import { PROVIDERS, RankedProviders, ProviderId } from "md4k-constants";

export const shouldUpdateSource = (
  currentSource: ProviderId,
  availableStreamingSources: ProviderId[]
) => {
  const allAvailableSources = [
    // Add all sources found from the API.
    ...availableStreamingSources,
    // And, add the current source if it is NOT a source that is serviced through the TMDB API.
    // Things like Plex, DVD etc are still valid sources but will never be found by the API.
    // The current source may be better or worse so it is included in the available list.
    ...(!PROVIDERS[currentSource].api ? [currentSource] : []),
  ];

  const noAvailableSources = allAvailableSources.length === 0;

  const bestSource =
    RankedProviders
      // Filter down the ranked sources to only be the ones that are in the available sources
      .filter(
        (rankedSource) => allAvailableSources.includes(rankedSource)
        // Go through the ranked sources and find the first match... either the current source (no change required) or a better source. Fallback to NONE.
      )
      .find(
        (rankedSource) =>
          rankedSource === currentSource ||
          allAvailableSources.includes(rankedSource)
      ) ?? ProviderId.NONE;

  return noAvailableSources
    ? ProviderId.NONE
    : bestSource !== currentSource
      ? bestSource
      : null;
};
