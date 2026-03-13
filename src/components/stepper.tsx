/**
 * Stepper Component
 *
 * Type-safe Stepper compound component.
 */

import React, { createContext, useContext, forwardRef, useCallback, useMemo, useState } from 'react';
import { memoWithDisplayName, validateControlledUncontrolled } from '../utils';
import type { FactoryOptions } from './types';

// ============================================================================
// Types
// ============================================================================

export interface StepperProps<T extends number> extends Omit<React.HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'value' | 'onChange'> {
  value?: T;
  onValueChange?: (value: T) => void;
  defaultValue?: T;
  max?: number;
  min?: number;
  step?: number;
  disabled?: boolean;
  children?: React.ReactNode;
}

export interface StepperItemProps<T extends number> extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'value'> {
  value: T;
  label?: string;
  description?: string;
  disabled?: boolean;
  children?: React.ReactNode;
}

export interface StepperNavigationProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  children?: React.ReactNode;
}

export interface StepperContextValue<T extends number> {
  value?: T;
  onValueChange?: (value: T) => void;
  max?: number;
  min?: number;
  step?: number;
  disabled?: boolean;
  parseValue: (value: string) => T;
}

export function createStepperContext<T extends number>() {
  return createContext<StepperContextValue<T> | undefined>(undefined);
}

export interface StepperFactoryOptions<T extends number> extends FactoryOptions<T> {}

// ============================================================================
// Factory
// ============================================================================

/**
 * Creates a type-safe Stepper.
 *
 * @example
 * ```tsx
 * const StepperComponent = createTypedStepper<number>();
 *
 * <StepperComponent.Stepper value={1} min={0} max={5} step={1}>
 *   <StepperComponent.StepperItem value={0}>Step 0</StepperComponent.StepperItem>
 *   <StepperComponent.StepperPrevious>Previous</StepperComponent.StepperPrevious>
 *   <StepperComponent.StepperNext>Next</StepperComponent.StepperNext>
 * </StepperComponent.Stepper>
 * ```
 */
export function createTypedStepper<T extends number>(options: StepperFactoryOptions<T> = {}) {
  const Context = createStepperContext<T>();
  const { parseValue: userParseValue } = options;

  const StepperBase = forwardRef<HTMLDivElement, StepperProps<T>>(
    ({ value, onValueChange, defaultValue, max, min, step, disabled, children, ...props }, ref) => {
      // Validate controlled/uncontrolled usage
      validateControlledUncontrolled({
        value,
        defaultValue,
        componentName: 'Stepper',
      });

      const [internalValue, setInternalValue] = useState<T | undefined>(defaultValue);
      const currentValue = value !== undefined ? value : internalValue;

      const parseValue = useMemo(
        () => {
          if (userParseValue) return userParseValue;
          return (v: string) => Number(v) as T;
        },
        [userParseValue]
      );

      const handleValueChange = useCallback(
        (newValue: T) => {
          onValueChange?.(newValue);
          if (value === undefined) {
            setInternalValue(newValue);
          }
        },
        [onValueChange, value]
      );

      const contextValue = useMemo(
        () => ({ value: currentValue, onValueChange: handleValueChange, max, min, step, disabled, parseValue }),
        [currentValue, handleValueChange, max, min, step, disabled, parseValue]
      );

      return (
        <Context.Provider value={contextValue}>
          <div ref={ref as React.Ref<HTMLDivElement>} role="group" {...props}>
            {children}
          </div>
        </Context.Provider>
      );
    }
  );

  const StepperItemBase = forwardRef<HTMLButtonElement, StepperItemProps<T>>(
    ({ value: itemValue, label, description, disabled, children, ...props }, ref) => {
      const context = useContext(Context);
      if (!context) {
        throw new Error('StepperItem must be used within Stepper.');
      }

      const { value, disabled: groupDisabled, onValueChange } = context;
      const isDisabled = disabled || groupDisabled;

      const handleClick = useCallback(() => {
        if (!isDisabled && value !== undefined) {
          onValueChange?.(itemValue);
        }
      }, [onValueChange, itemValue, isDisabled, value]);

      return (
        <button
          ref={ref as React.Ref<HTMLButtonElement>}
          type="button"
          role="radio"
          aria-checked={value === itemValue}
          disabled={isDisabled}
          onClick={handleClick}
          {...props}
        >
          {children || (
            <>
              {label && <span className="stepper-label">{label}</span>}
              {description && <span className="stepper-description">{description}</span>}
            </>
          )}
        </button>
      );
    }
  );

  const StepperPreviousBase = forwardRef<HTMLButtonElement, StepperNavigationProps>((props, ref) => {
    const context = useContext(Context);
    if (!context) {
      throw new Error('StepperPrevious must be used within Stepper.');
    }

    const { value, min, step, disabled: groupDisabled, onValueChange } = context;
    const minVal = min ?? 0;
    const stepVal = step ?? 1;
    const isDisabled = groupDisabled || (value !== undefined && value <= minVal);

    const handleClick = useCallback(() => {
      if (!isDisabled && value !== undefined) {
        const newValue = Math.max(value - stepVal, minVal) as T;
        onValueChange?.(newValue);
      }
    }, [onValueChange, value, stepVal, minVal, isDisabled]);

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type="button"
        aria-label="Previous"
        aria-disabled={isDisabled}
        disabled={isDisabled}
        onClick={handleClick}
        {...props}
      />
    );
  });

  const StepperNextBase = forwardRef<HTMLButtonElement, StepperNavigationProps>((props, ref) => {
    const context = useContext(Context);
    if (!context) {
      throw new Error('StepperNext must be used within Stepper.');
    }

    const { value, max, step, disabled: groupDisabled, onValueChange } = context;
    const maxVal = max ?? 100;
    const stepVal = step ?? 1;
    const isDisabled = groupDisabled || (value !== undefined && value >= maxVal);

    const handleClick = useCallback(() => {
      if (!isDisabled && value !== undefined) {
        const newValue = Math.min(value + stepVal, maxVal) as T;
        onValueChange?.(newValue);
      }
    }, [onValueChange, value, stepVal, maxVal, isDisabled]);

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type="button"
        aria-label="Next"
        aria-disabled={isDisabled}
        disabled={isDisabled}
        onClick={handleClick}
        {...props}
      />
    );
  });

  const useStepperContext = () => {
    const context = useContext(Context);
    if (!context) {
      throw new Error('useStepperContext must be used within Stepper');
    }
    return context;
  };

  return {
    Context,
    Stepper: memoWithDisplayName(StepperBase, 'Stepper'),
    StepperItem: memoWithDisplayName(StepperItemBase, 'StepperItem'),
    StepperPrevious: memoWithDisplayName(StepperPreviousBase, 'StepperPrevious'),
    StepperNext: memoWithDisplayName(StepperNextBase, 'StepperNext'),
    useStepperContext,
  };
}
