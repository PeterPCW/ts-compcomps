/**
 * Parser and serializer utilities for type-safe value conversion
 *
 * Handles conversion between string (UI library format) and user types.
 */

import type { ValueType } from '../components/types';

/**
 * Creates a parser function for converting string values to type T
 */
export function createTypeParser<T extends ValueType>(
  options?: { parseValue?: (value: string) => T }
): (value: string) => T {
  const { parseValue } = options || {};
  if (parseValue) return parseValue;
  return (value: string) => value as unknown as T;
}

/**
 * Creates a serializer function for converting type T to string
 */
export function createTypeSerializer<T extends ValueType>(
  options?: { serializeValue?: (value: T) => string }
): (value: T) => string {
  const { serializeValue } = options || {};
  if (serializeValue) return serializeValue;
  return (value: T) => String(value);
}
