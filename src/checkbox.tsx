/**
 * Checkbox Group Component
 *
 * Requires: npm install @radix-ui/react-checkbox
 *
 * @example
 * ```tsx
 * import { createTypedCheckboxGroup } from 'ts-compcomps/checkbox';
 *
 * type Color = 'red' | 'green' | 'blue';
 * const Checkboxes = createTypedCheckboxGroup<Color>();
 *
 * <Checkboxes.CheckboxGroup onValueChange={handleChange}>
 *   <Checkboxes.CheckboxItem value="red">Red</Checkboxes.CheckboxItem>
 *   <Checkboxes.CheckboxItem value="green">Green</Checkboxes.CheckboxItem>
 * </Checkboxes.CheckboxGroup>
 * ```
 */

import React, { createContext, useContext, forwardRef, useCallback, useState } from 'react';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { memoWithDisplayName, validateControlledUncontrolled } from './utils';

// ============================================================================
// Types
// ============================================================================

export type ValueType = string | number | boolean;

export interface CheckboxGroupProps<T extends ValueType> {
  value?: T[];
  onValueChange?: (value: T[]) => void;
  defaultValue?: T[];
  children: React.ReactNode;
  disabled?: boolean;
  name?: string;
}

export interface CheckboxItemProps<T extends ValueType> {
  value: T;
  children: React.ReactNode;
  disabled?: boolean;
  checked?: boolean;
}

export interface CheckboxIndicatorProps {
  children?: React.ReactNode;
}

export interface CheckboxGroupContextValue<T extends ValueType> {
  value?: T[];
  onValueChange?: (checked: boolean, value: string) => void;
}

export function createCheckboxGroupContext<T extends ValueType>() {
  return createContext<CheckboxGroupContextValue<T> | undefined>(undefined);
}

// ============================================================================
// Utility
// ============================================================================

// memoWithDisplayName imported from ./utils

function computeNewValue<T>(currentValue: T[], checked: boolean, itemValue: T): T[] {
  if (checked) {
    return [...currentValue, itemValue];
  }
  return currentValue.filter((v) => v !== itemValue);
}

// ============================================================================
// Factory
// ============================================================================

export function createTypedCheckboxGroup<T extends ValueType>() {
  const Context = createCheckboxGroupContext<T>();

  const CheckboxGroupBase = forwardRef<HTMLDivElement, CheckboxGroupProps<T>>(
    ({ value, onValueChange, defaultValue, children, disabled, name, ...props }, ref) => {
      // Validate controlled/uncontrolled usage
      validateControlledUncontrolled({
        value,
        defaultValue,
        componentName: 'CheckboxGroup',
      });

      const [internalValue, setInternalValue] = useState<T[] | undefined>(defaultValue);
      const currentValue = value ?? internalValue ?? [];

      const handleValueChange = useCallback(
        (checked: boolean, itemValue: string) => {
          const parsedValue = itemValue as unknown as T;
          const newValue = computeNewValue(currentValue, checked, parsedValue);

          onValueChange?.(newValue);
          if (value === undefined) {
            setInternalValue(newValue);
          }
        },
        [onValueChange, currentValue, value]
      );

      return (
        <Context.Provider value={{ value: currentValue, onValueChange: handleValueChange }}>
          <div ref={ref as React.Ref<HTMLDivElement>} role="group" aria-label="Checkbox group" {...props}>
            {children}
          </div>
        </Context.Provider>
      );
    }
  );

  const CheckboxItemBase = forwardRef<HTMLButtonElement, CheckboxItemProps<T>>(
    ({ value: itemValue, children, checked, disabled, ...props }, ref) => {
      const context = useContext(Context);
      const isChecked = checked ?? (context?.value?.includes(itemValue) ?? false);

      const handleCheckedChange = useCallback(
        (checked: boolean) => {
          context?.onValueChange?.(checked, String(itemValue));
        },
        [context, itemValue]
      );

      return (
        <CheckboxPrimitive.Root
          ref={ref as React.Ref<HTMLButtonElement>}
          checked={isChecked}
          onCheckedChange={handleCheckedChange}
          disabled={disabled}
          value={String(itemValue)}
          {...props}
        >
          {children}
          <CheckboxPrimitive.Indicator />
        </CheckboxPrimitive.Root>
      );
    }
  );

  const CheckboxIndicatorBase = forwardRef<HTMLSpanElement, CheckboxIndicatorProps>((props, ref) => {
    return <CheckboxPrimitive.Indicator ref={ref as React.Ref<HTMLSpanElement>} {...props} />;
  });

  const useCheckboxGroupContext = () => {
    const context = useContext(Context);
    if (!context) {
      throw new Error('useCheckboxGroupContext must be used within CheckboxGroup');
    }
    return context;
  };

  return {
    Context,
    CheckboxGroup: memoWithDisplayName(CheckboxGroupBase, 'CheckboxGroup'),
    CheckboxItem: memoWithDisplayName(CheckboxItemBase, 'CheckboxItem'),
    CheckboxIndicator: memoWithDisplayName(CheckboxIndicatorBase, 'CheckboxIndicator'),
    useCheckboxGroupContext,
  };
}
