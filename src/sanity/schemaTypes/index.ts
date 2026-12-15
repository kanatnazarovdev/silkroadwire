import { type SchemaTypeDefinition } from "sanity";
import { dispatchType } from "./dispatch";
import { regionType } from "./region";
import { topicType } from "./topic";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [dispatchType, regionType, topicType],
};
