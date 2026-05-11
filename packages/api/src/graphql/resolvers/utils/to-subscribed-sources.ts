import { type TMDBProviderResults } from "../../types/tmdb.types.js";
import { tmdbProviderToSource } from "./tmdb_provider_to_source.js";
import { PROVIDERS, RankedProviders } from "md4k-constants";

export const toSubscribedSources = (
  providerData: TMDBProviderResults | null
) => {
  const availableSources = [
    // Prioritize flatrate services over ad supported.
    ...(providerData?.results?.CA?.flatrate ?? []),
    ...(providerData?.results?.CA?.ads ?? []),
  ]
    .map(({ provider_name }) => tmdbProviderToSource(provider_name))
    .filter((source) => source !== 0 && PROVIDERS[source].subscribed);

  return RankedProviders.filter((rankedSource) =>
    availableSources.includes(rankedSource as number)
  );
};
