import { type QueryResolvers } from "../../../__generated__/graphql.js";
import { type Provider } from "../../types/db.types.js";

export const providers: QueryResolvers["providers"] = async (_, __, { db }) => {
  console.log(await db.collection("providers"));
  return await db
    .collection<Provider>("providers")
    .find({})
    .project<Omit<Provider, "_id">>({ _id: 0 })
    .toArray();
};
