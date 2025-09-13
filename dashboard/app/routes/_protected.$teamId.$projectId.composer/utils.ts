import unset from "lodash/unset";

import { deepClean } from "~/lib/utils";

import type { FormSchema } from "./schema";

const INVALID_FIELDS = ["_disclose_content", "_providers", "post_type"];

export const cleanPayload = (obj: FormSchema) => {
  const result = { ...obj };

  INVALID_FIELDS.forEach((key) => {
    unset(result, key);
  });

  if (result.media) {
    result.media = result.media.map((media) => ({
      url: media.url,
    }));
  }

  // Convert scheduled_at Date to ISO string for API
  if (result.scheduled_at) {
    result.scheduled_at = result.scheduled_at.toISOString();
  }

  return deepClean(result);
};
