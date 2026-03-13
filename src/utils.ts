/**
 * Shared utilities for ts-compcomps
 *
 * Common utility functions used across the library.
 */

import React, { memo } from 'react';

/**
 * Creates a memoized component with a displayName.
 * This helps with debugging and React DevTools.
 */
export function memoWithDisplayName<T extends React.ComponentType<any>>(
  component: T,
  name: string
): React.MemoExoticComponent<T> & { displayName: string } {
  const memoized = memo(component);
  (memoized as React.MemoExoticComponent<T> & { displayName: string }).displayName = name;
  return memoized as React.MemoExoticComponent<T> & { displayName: string };
}

/**
 * Creates a typed context with proper undefined handling.
 */
export function createTypedContext<T>(): React.Context<T | undefined> {
  return React.createContext<T | undefined>(undefined);
}

// Re-export utilities from submodules
export { createTypeParser, createTypeSerializer } from './utils/parsers';
export { castRef, type ElementRefMap, type GetRef } from './utils/refs';
export { validateValue, validateControlledUncontrolled } from './utils/validation';
