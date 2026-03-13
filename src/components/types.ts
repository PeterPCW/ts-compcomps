/**
 * Core type definitions for ts-compcomps
 *
 * Shared types used across all components.
 */

import React from 'react';

/**
 * Valid value types for compound components.
 */
export type ValueType = string | number | boolean;

/**
 * Available UI library backends
 */
export type Backend = 'radix' | 'ark' | 'kobalte';

/**
 * Options for configuring a typed compound component factory.
 */
export interface FactoryOptions<T extends ValueType> {
  /**
   * Custom parser to convert string values from the underlying UI library
   * back to the original type T. Required for non-string types like numbers.
   */
  parseValue?: (value: string) => T;
  /**
   * Custom serializer to convert type T to string for the underlying UI library.
   */
  serializeValue?: (value: T) => string;
}

/**
 * Error boundary props
 */
export interface ErrorBoundaryProps {
  fallback: (error: Error, reset: () => void) => React.ReactNode;
  children: React.ReactNode;
}

export interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}
