import { type QueryResult, gql, useQuery } from "@apollo/client";
import {
  type GetProvidersQuery,
  type Provider,
} from "../../__generated__/graphql";

export const GET_PROVIDERS = gql`
  query GetProviders {
    providers {
      api
      id
      imageId
      name
      permanent
      priority
      searchUrl
      subscribed
      tmdbProviderName
    }
  }
`;

export const useGetProviders = (): {
  providers: Provider[];
  providersById: Record<number, Provider>;
} & Omit<QueryResult<GetProvidersQuery>, "data"> => {
  const { data, loading, ...rest } = useQuery<GetProvidersQuery>(
    GET_PROVIDERS,
    {
      fetchPolicy: "cache-and-network",
    }
  );

  return {
    providers: data?.providers ?? [],
    providersById: (data?.providers ?? []).reduce<Record<number, Provider>>(
      (acc, provider) => {
        acc[provider.id] = provider;
        return acc;
      },
      {}
    ),
    ...rest,
    loading: loading && !data,
  };
};
