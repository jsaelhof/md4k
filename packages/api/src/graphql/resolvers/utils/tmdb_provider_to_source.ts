import { PROVIDERS, ProviderId } from "md4k-constants";

export const tmdbProviderToSource = (provider_name: string) =>
  Object.values(PROVIDERS)
    .filter((provider) => "tmdbProviderName" in provider)
    .find(({ tmdbProviderName }) => tmdbProviderName === provider_name)
    ?.source ?? ProviderId.NONE;
