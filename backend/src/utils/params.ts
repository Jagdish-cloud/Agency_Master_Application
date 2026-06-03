import { HttpError } from "./httpError.js";

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function getStringParam(value: unknown, name: string): string {
  if (typeof value !== "string" || value.length === 0) {
    throw new HttpError(400, `Missing path parameter: ${name}`);
  }
  return value;
}

export function getUuidParam(value: unknown, name: string): string {
  const str = getStringParam(value, name);
  if (!UUID_REGEX.test(str)) {
    throw new HttpError(400, `Invalid UUID for path parameter: ${name}`);
  }
  return str;
}
