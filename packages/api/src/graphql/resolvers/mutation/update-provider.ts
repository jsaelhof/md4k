import { type MutationResolvers } from "../../../__generated__/graphql.js";
import { type Provider } from "../../types/db.types.js";

export const updateProvider: MutationResolvers["updateProvider"] = async (
  parent,
  { provider },
  { db }
) => {
  const updatedProvider = await db
    .collection<Provider>("providers")
    .findOneAndUpdate(
      { id: provider.id },
      {
        $set: {
          ...Object.entries(provider as Provider).reduce<{
            [key: string]: Provider[keyof Provider]; // Created a union of all possible types of all Movie values: https://stackoverflow.com/questions/50044023/get-union-type-from-indexed-object-values
          }>((filteredProvider, [key, value]) => {
            if (value != null) filteredProvider[key] = value;
            return filteredProvider;
          }, {}),
        },
      },
      {
        returnDocument: "after",
      }
    );

  if (updatedProvider !== null) {
    return updatedProvider;
  } else {
    throw new Error(`Error editing provider: ${provider.id}`);
  }
};
