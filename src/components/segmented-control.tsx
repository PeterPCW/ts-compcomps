/**
 * SegmentedControl Component
 *
 * Type-safe SegmentedControl (ToggleGroup) compound component built on Radix UI.
 */

import React, { createContext, useContext, forwardRef, useCallback, useMemo } from 'react';
import * as ToggleGroupPrimitive from '@radix-ui/react-toggle-group';
import { memoWithDisplayName, createTypeParser, validateControlledUncontrolled } from '../utils';
import type { ValueType, FactoryOptions } from './types';

// ============================================================================
// Types
// ============================================================================

export interface SegmentedControlProps<T extends ValueType> extends Omit<React.HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'value' | 'onChange'> {
  value?: T;
  onValueChange?: (value: T) => void;
  defaultValue?: T;
  disabled?: boolean;
  children?: React.ReactNode;
  orientation?: 'horizontal' | 'vertical';
  dir?: 'ltr' | 'rtl';
}

export interface SegmentedControlItemProps<T extends ValueType> extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'value'> {
  value: T;
  disabled?: boolean;
  children?: React.ReactNode;
}

export interface SegmentedControlContextValue<T extends ValueType> {
  value?: T;
  onValueChange?: (value: T) => void;
  disabled?: boolean;
  parseValue: (value: string) => T;
}

export function createSegmentedControlContext<T extends ValueType>() {
  return createContext<SegmentedControlContextValue<T> | undefined>(undefined);
}

export interface SegmentedControlFactoryOptions<T extends ValueType> extends FactoryOptions<T> {}

// ============================================================================
// Factory
// ============================================================================

/**
 * Creates a type-safe SegmentedControl.
 *
 * @example
 * ```tsx
 * type Period = 'day' | 'week' | 'month';
 * const PeriodSelector = createTypedSegmentedControl<Period>();
 *
 * <PeriodSelector.SegmentedControl defaultValue="week">
 *   <PeriodSelector.SegmentedControlItem value="day">Day</PeriodSelector.SegmentedControlItem>
 * </PeriodSelector.SegmentedControl>
 * ```
 */
export function createTypedSegmentedControl<T extends ValueType>(options: SegmentedControlFactoryOptions<T> = {}) {
  const Context = createSegmentedControlContext<T>();
  const { parseValue: userParseValue } = options;

  const SegmentedControlBase = forwardRef<HTMLDivElement, SegmentedControlProps<T>>(
    ({ value, onValueChange, defaultValue, disabled, children, orientation, dir, ...props }, ref) => {
      // Validate controlled/uncontrolled usage
      validateControlledUncontrolled({
        value,
        defaultValue,
        componentName: 'SegmentedControl',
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
        <Context.Provider value={{ value, onValueChange, disabled, parseValue }}>
          <ToggleGroupPrimitive.Root
            ref={ref as React.Ref<HTMLDivElement>}
            type="single"
            value={value !== undefined ? String(value) : undefined}
            onValueChange={handleValueChange}
            defaultValue={defaultValue !== undefined ? String(defaultValue) : undefined}
            disabled={disabled}
            orientation={orientation}
            dir={dir}
            {...props}
          >
            {children}
          </ToggleGroupPrimitive.Root>
        </Context.Provider>
      );
    }
  );

  const SegmentedControlItemBase = forwardRef<HTMLButtonElement, SegmentedControlItemProps<T>>(
    ({ value: itemValue, disabled, children, ...props }, ref) => {
      const context = useContext(Context);
      if (!context) {
        throw new Error(
          'SegmentedControlItem must be used within SegmentedControl. ' +
          'Did you forget to wrap your items in SegmentedControl?'
        );
      }

      const { disabled: groupDisabled } = context;
      const isDisabled = disabled || groupDisabled;

      return (
        <ToggleGroupPrimitive.Item ref={ref as React.Ref<HTMLButtonElement>} value={String(itemValue)} disabled={isDisabled} {...props}>
          {children}
        </ToggleGroupPrimitive.Item>
      );
    }
  );

  const useSegmentedControlContext = () => {
    const context = useContext(Context);
    if (!context) {
      throw new Error('useSegmentedControlContext must be used within SegmentedControl');
    }
    return context;
  };

  return {
    Context,
    SegmentedControl: memoWithDisplayName(SegmentedControlBase, 'SegmentedControl'),
    SegmentedControlItem: memoWithDisplayName(SegmentedControlItemBase, 'SegmentedControlItem'),
    useSegmentedControlContext,
  };
}
