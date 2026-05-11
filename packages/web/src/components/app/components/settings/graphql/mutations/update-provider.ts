import {
  type BaseMutationOptions,
  gql,
  type MutationHookOptions,
  useMutation,
} from "@apollo/client";
import {
  type Provider,
  type UpdateProviderMutation,
  type UpdateProviderMutationVariables,
} from "../../../../../../__generated__/graphql";

export const UPDATE_PROVIDER = gql`
  mutation updateProvider($provider: ProviderInput!) {
    updateProvider(provider: $provider) {
      id
      subscribed
    }
  }
`;

type UpdateProviderMutationOptions = BaseMutationOptions<
  UpdateProviderMutation,
  UpdateProviderMutationVariables
>;

export const updateProviderOptions = (
  provider: Provider
): UpdateProviderMutationOptions => {
  return {
    variables: {
      provider,
    },
    optimisticResponse: {
      updateProvider: { ...provider },
    },
  };
};

export type UseUpdateProviderProps = Pick<MutationHookOptions, "onError">;

export const useUpdateProvider = ({ onError }: UseUpdateProviderProps) =>
  useMutation<UpdateProviderMutation, UpdateProviderMutationVariables>(
    UPDATE_PROVIDER,
    {
      onError,
    }
  );
