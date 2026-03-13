/**
 * Select Component
 *
 * Requires: npm install @radix-ui/react-select
 *
 * @example
 * ```tsx
 * import { createTypedSelect } from 'ts-compcomps/select';
 *
 * type Color = 'red' | 'green' | 'blue';
 * const ColorSelect = createTypedSelect<Color>();
 *
 * <ColorSelect.Select value={color} onValueChange={setColor}>
 *   <ColorSelect.SelectTrigger placeholder="Select a color" />
 *   <ColorSelect.SelectContent>
 *     <ColorSelect.SelectItem value="red">Red</ColorSelect.SelectItem>
 *   </ColorSelect.SelectContent>
 * </ColorSelect.Select>
 * ```
 */

import React, { createContext, useContext, forwardRef, useCallback, useMemo, memo } from 'react';
import * as SelectPrimitive from '@radix-ui/react-select';
import { memoWithDisplayName, validateControlledUncontrolled } from './utils';

// ============================================================================
// Types
// ============================================================================

export type ValueType = string | number | boolean;

export interface SelectProps<T extends ValueType> {
  value?: T;
  onValueChange?: (value: T) => void;
  defaultValue?: T;
  children: React.ReactNode;
  disabled?: boolean;
}

export interface SelectTriggerProps {
  children?: React.ReactNode;
  placeholder?: string;
}

export interface SelectValueProps {
  placeholder?: string;
}

export interface SelectItemProps<T extends ValueType> {
  value: T;
  children: React.ReactNode;
  disabled?: boolean;
}

export interface SelectContentProps {
  children: React.ReactNode;
}

export interface SelectGroupProps {
  children: React.ReactNode;
  label?: string;
}

export interface SelectContextValue<T extends ValueType> {
  value?: T;
  onValueChange?: (value: T) => void;
}

export function createSelectContext<T extends ValueType>() {
  return createContext<SelectContextValue<T> | undefined>(undefined);
}

// ============================================================================
// Factory
// ============================================================================

export function createTypedSelect<T extends ValueType>() {
  const Context = createSelectContext<T>();

  const SelectBase = forwardRef<HTMLDivElement, SelectProps<T>>(
    ({ value, onValueChange, defaultValue, children, disabled, ...props }, ref) => {
      // Validate controlled/uncontrolled usage
      validateControlledUncontrolled({
        value,
        defaultValue,
        componentName: 'Select',
      });

      const handleValueChange = useCallback(
        (newValue: string) => {
          onValueChange?.(newValue as unknown as T);
        },
        [onValueChange]
      );

      return (
        <Context.Provider value={{ value, onValueChange }}>
          <SelectPrimitive.Root
            ref={ref as React.Ref<HTMLDivElement>}
            value={value !== undefined ? String(value) : undefined}
            onValueChange={handleValueChange}
            defaultValue={defaultValue !== undefined ? String(defaultValue) : undefined}
            disabled={disabled}
            {...props}
          >
            {children}
          </SelectPrimitive.Root>
        </Context.Provider>
      );
    }
  );

  const SelectTriggerBase = forwardRef<HTMLButtonElement, SelectTriggerProps>(
    ({ children, placeholder, ...props }, ref) => {
      return (
        <SelectPrimitive.Trigger ref={ref as React.Ref<HTMLButtonElement>} {...props}>
          <SelectPrimitive.Value placeholder={placeholder} />
          <SelectPrimitive.Icon />
        </SelectPrimitive.Trigger>
      );
    }
  );

  const SelectValueBase = forwardRef<HTMLSpanElement, SelectValueProps>(({ placeholder, ...props }, ref) => {
    return <SelectPrimitive.Value ref={ref as React.Ref<HTMLSpanElement>} placeholder={placeholder} {...props} />;
  });

  const SelectItemBase = forwardRef<HTMLDivElement, SelectItemProps<T>>(
    ({ value: itemValue, children, disabled, ...props }, ref) => {
      return (
        <SelectPrimitive.Item ref={ref as React.Ref<HTMLDivElement>} value={String(itemValue)} disabled={disabled} {...props}>
          <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
          <SelectPrimitive.ItemIndicator />
        </SelectPrimitive.Item>
      );
    }
  );

  const SelectContentBase = forwardRef<HTMLDivElement, SelectContentProps>(({ children, ...props }, ref) => {
    return (
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content ref={ref as React.Ref<HTMLDivElement>} {...props}>
          <SelectPrimitive.Viewport>{children}</SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    );
  });

  const SelectGroupBase = forwardRef<HTMLDivElement, SelectGroupProps>(({ children, label, ...props }, ref) => {
    return (
      <SelectPrimitive.Group ref={ref as React.Ref<HTMLDivElement>} {...props}>
        {label && <SelectPrimitive.Label>{label}</SelectPrimitive.Label>}
        {children}
      </SelectPrimitive.Group>
    );
  });

  const useSelectContext = () => {
    const context = useContext(Context);
    if (!context) {
      throw new Error('useSelectContext must be used within Select');
    }
    return context;
  };

  return {
    Context,
    Select: memoWithDisplayName(SelectBase, 'Select'),
    SelectTrigger: memoWithDisplayName(SelectTriggerBase, 'SelectTrigger'),
    SelectValue: memoWithDisplayName(SelectValueBase, 'SelectValue'),
    SelectItem: memoWithDisplayName(SelectItemBase, 'SelectItem'),
    SelectContent: memoWithDisplayName(SelectContentBase, 'SelectContent'),
    SelectGroup: memoWithDisplayName(SelectGroupBase, 'SelectGroup'),
    useSelectContext,
  };
}
