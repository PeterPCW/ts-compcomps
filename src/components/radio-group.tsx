/**
 * RadioGroup Component
 *
 * Type-safe RadioGroup compound component built on Radix UI.
 */

import React, { createContext, useContext, forwardRef, useCallback, useMemo } from 'react';
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import { memoWithDisplayName, createTypeParser, validateControlledUncontrolled } from '../utils';
import type { ValueType, FactoryOptions, Backend } from './types';

// ============================================================================
// Types
// ============================================================================

export interface RadioGroupProps<T extends ValueType> extends Omit<React.HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'value' | 'onChange' | 'children'> {
  value?: T;
  onValueChange?: (value: T) => void;
  defaultValue?: T;
  children?: React.ReactNode;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  orientation?: 'horizontal' | 'vertical';
  dir?: 'ltr' | 'rtl';
  loop?: boolean;
}

export interface RadioItemProps<T extends ValueType> extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'value'> {
  value: T;
  children: React.ReactNode;
  disabled?: boolean;
  required?: boolean;
}

export interface RadioIndicatorProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'children'> {
  children?: React.ReactNode;
  forceMount?: true;
}

export interface RadioLabelProps<T extends ValueType> extends Omit<React.LabelHTMLAttributes<HTMLLabelElement>, 'value'> {
  value?: T;
  children?: React.ReactNode;
}

export interface RadioGroupContextValue<T extends ValueType> {
  value?: T;
  onValueChange?: (value: T) => void;
  parseValue: (value: string) => T;
}

export function createRadioGroupContext<T extends ValueType>() {
  return createContext<RadioGroupContextValue<T> | undefined>(undefined);
}

// ============================================================================
// Factory
// ============================================================================

export interface RadioGroupFactoryOptions<T extends ValueType> extends FactoryOptions<T> {
  /**
   * UI library backend to use. Defaults to 'radix'.
   */
  backend?: Backend;
}

/**
 * Creates a type-safe RadioGroup compound component.
 *
 * @example
 * ```tsx
 * type Status = 'draft' | 'published' | 'archived';
 * const StatusRadio = createTypedRadioGroup<Status>();
 *
 * <StatusRadio.RadioGroup value={status} onValueChange={setStatus}>
 *   <StatusRadio.RadioItem value="draft">Draft</StatusRadio.RadioItem>
 * </StatusRadio.RadioGroup>
 * ```
 *
 * @example with backend
 * ```tsx
 * // Use Ark UI backend
 * import { createTypedRadioGroup } from 'ts-compcomps/ark';
 * const StatusRadio = createTypedRadioGroup<Status>();
 * ```
 */
export function createTypedRadioGroup<T extends ValueType>(options: RadioGroupFactoryOptions<T> = {}) {
  const { backend = 'radix' } = options;

  // Warn if non-default backend is selected (direct imports recommended)
  if (backend !== 'radix') {
    console.warn(
      `[RadioGroup] Backend '${backend}' is not directly supported in the main export. ` +
      `Import from 'ts-compcomps/${backend}' for ${backend.toUpperCase()} UI support.`
    );
  }

  // Radix implementation (default)
  const Context = createRadioGroupContext<T>();
  const { parseValue: userParseValue } = options;

  const RadioGroupBase = forwardRef<HTMLDivElement, RadioGroupProps<T>>(
    ({ value, onValueChange, defaultValue, children, ...props }, ref) => {
      // Validate controlled/uncontrolled usage
      validateControlledUncontrolled({
        value,
        defaultValue,
        componentName: 'RadioGroup',
      });

      const parseValue = useMemo(() => createTypeParser({ parseValue: userParseValue }), [userParseValue]);

      const handleValueChange = useCallback(
        (newValue: string) => {
          const parsed = parseValue(newValue);
          onValueChange?.(parsed);
        },
        [onValueChange, parseValue]
      );

      return (
        <Context.Provider value={{ value, onValueChange, parseValue }}>
          <RadioGroupPrimitive.Root
            ref={ref as React.Ref<HTMLDivElement>}
            value={value !== undefined ? String(value) : undefined}
            onValueChange={handleValueChange}
            defaultValue={defaultValue !== undefined ? String(defaultValue) : undefined}
            {...props}
          >
            {children}
          </RadioGroupPrimitive.Root>
        </Context.Provider>
      );
    }
  );

  const RadioItemBase = forwardRef<HTMLButtonElement, RadioItemProps<T>>(
    ({ value: itemValue, children, ...props }, ref) => {
      const context = useContext(Context);
      if (!context) {
        throw new Error(
          'RadioItem must be used within RadioGroup. ' +
          'Did you forget to wrap your RadioItems in RadioGroup?'
        );
      }

      return (
        <RadioGroupPrimitive.Item ref={ref as React.Ref<HTMLButtonElement>} value={String(itemValue)} {...props}>
          {children}
          <RadioGroupPrimitive.Indicator />
        </RadioGroupPrimitive.Item>
      );
    }
  );

  const RadioIndicatorBase = forwardRef<HTMLSpanElement, RadioIndicatorProps>((props, ref) => {
    return <RadioGroupPrimitive.Indicator ref={ref as React.Ref<HTMLSpanElement>} {...props} />;
  });

  const RadioLabelBase = forwardRef<HTMLLabelElement, RadioLabelProps<T>>(
    ({ children, ...props }, ref) => {
      const context = useContext(Context);
      if (!context) {
        throw new Error('RadioLabel must be used within RadioGroup.');
      }

      return (
        <label ref={ref as React.Ref<HTMLLabelElement>} {...props}>
          {children}
        </label>
      );
    }
  );

  // Hook for external use
  const useRadioGroupContext = () => {
    const context = useContext(Context);
    if (!context) {
      throw new Error('useRadioGroupContext must be used within RadioGroup');
    }
    return context;
  };

  return {
    Context,
    RadioGroup: memoWithDisplayName(RadioGroupBase, 'RadioGroup'),
    RadioItem: memoWithDisplayName(RadioItemBase, 'RadioItem'),
    RadioIndicator: memoWithDisplayName(RadioIndicatorBase, 'RadioIndicator'),
    RadioLabel: memoWithDisplayName(RadioLabelBase, 'RadioLabel'),
    useRadioGroupContext,
  };
}
