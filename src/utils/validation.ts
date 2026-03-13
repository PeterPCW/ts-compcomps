/**
 * Validation utilities for development mode warnings
 *
 * Provides helpful warnings for common misuse patterns.
 * These only run in development mode and are stripped in production.
 */

import type { ValueType } from '../components/types';

/**
 * Validates that a value is in the allowed values list
 * Only runs in development mode
 */
export function validateValue<T extends ValueType>(options: {
  value?: T;
  allowedValues?: T[];
  componentName: string;
  propName?: string;
}): void {
  const { value, allowedValues, componentName, propName = 'value' } = options;

  if (value !== undefined && allowedValues && !allowedValues.includes(value)) {
    console.warn(
      `[${componentName}] ${propName} "${value}" is not in allowed values. ` +
      `Allowed: ${allowedValues.join(', ')}`
    );
  }
}

/**
 * Validates that controlled and uncontrolled props aren't both provided
 * Only runs in development mode
 */
export function validateControlledUncontrolled(options: {
  value?: unknown;
  defaultValue?: unknown;
  componentName: string;
  controlledPropName?: string;
  uncontrolledPropName?: string;
}): void {
  const { value, defaultValue, componentName, controlledPropName = 'value', uncontrolledPropName = 'defaultValue' } = options;

  if (value !== undefined && defaultValue !== undefined) {
    console.warn(
      `[${componentName}] Both "${controlledPropName}" and "${uncontrolledPropName}" provided. ` +
      `"${uncontrolledPropName}" will be ignored. Use either controlled or uncontrolled, not both.`
    );
  }
}
