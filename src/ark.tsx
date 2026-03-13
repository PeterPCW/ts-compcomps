/**
 * Ark UI Backend for Compound Component Type Safety Library
 *
 * This module provides Ark UI implementations of the factory functions.
 * Ark UI is a headless UI library from the Chakra UI team.
 *
 * @example
 * ```tsx
 * import { createTypedRadioGroup } from 'ts-compcomps';
 * // Or with explicit backend:
 * import { createTypedRadioGroup } from 'ts-compcomps/ark';
 *
 * type Status = 'draft' | 'published';
 * const StatusRadio = createTypedRadioGroupArk<Status>();
 * ```
 */

import React, {
  createContext,
  useContext,
  forwardRef,
  useState,
  useCallback,
  useMemo,
  memo,
} from 'react';
import * as ArkRadioGroup from '@ark-ui/react/radio-group';
import * as ArkTabs from '@ark-ui/react/tabs';

// ============================================================================
// Type Definitions
// ============================================================================

import type { ValueType, FactoryOptions } from './index';

function createTypeParser<T extends ValueType>(
  parseValue?: (value: string) => T
): (value: string) => T {
  if (parseValue) return parseValue;
  return (value: string) => value as unknown as T;
}

function memoWithDisplayName<T extends React.ComponentType<any>>(
  component: T,
  name: string
): React.MemoExoticComponent<T> & { displayName: string } {
  const memoized = memo(component);
  (memoized as React.MemoExoticComponent<T> & { displayName: string }).displayName = name;
  return memoized as React.MemoExoticComponent<T> & { displayName: string };
}

// ============================================================================
// Ark UI Radio Group
// ============================================================================

export interface RadioGroupPropsArk<T extends ValueType> {
  value?: T;
  onValueChange?: (value: T) => void;
  defaultValue?: T;
  children: React.ReactNode;
  disabled?: boolean;
}

export interface RadioItemPropsArk<T extends ValueType> {
  value: T;
  children: React.ReactNode;
  disabled?: boolean;
}

export interface RadioIndicatorPropsArk {
  children?: React.ReactNode;
}

interface RadioGroupContextValue<T extends ValueType> {
  value?: T;
  onValueChange?: (value: T) => void;
}

function createRadioGroupContext<T extends ValueType>() {
  return createContext<RadioGroupContextValue<T> | undefined>(undefined);
}

export interface RadioGroupFactoryOptionsArk<T extends ValueType> extends FactoryOptions<T> {}

/**
 * Creates a type-safe RadioGroup using Ark UI.
 */
export function createTypedRadioGroupArk<T extends ValueType>(
  options: RadioGroupFactoryOptionsArk<T> = {}
) {
  const Context = createRadioGroupContext<T>();
  const { parseValue: userParseValue } = options;

  const RadioGroupBase = forwardRef<HTMLDivElement, RadioGroupPropsArk<T>>(
    ({ value, onValueChange, defaultValue, children, disabled }, ref) => {
      const parseValue = useMemo(() => createTypeParser(userParseValue), [userParseValue]);

      const handleValueChange = useCallback(
        (details: { value: string }) => {
          const parsed = parseValue(details.value);
          onValueChange?.(parsed);
        },
        [onValueChange, parseValue]
      );

      return (
        <Context.Provider value={{ value, onValueChange }}>
          <ArkRadioGroup.Root
            ref={ref as React.Ref<HTMLDivElement>}
            value={value !== undefined ? String(value) : undefined}
            onValueChange={handleValueChange}
            defaultValue={defaultValue !== undefined ? String(defaultValue) : undefined}
            disabled={disabled}
          >
            {children}
          </ArkRadioGroup.Root>
        </Context.Provider>
      );
    }
  );

  const RadioItemBase = forwardRef<HTMLButtonElement, RadioItemPropsArk<T>>(
    ({ value: itemValue, children, disabled }, ref) => {
      return (
        <ArkRadioGroup.Item ref={ref as React.Ref<HTMLButtonElement>} value={String(itemValue)} disabled={disabled}>
          {children}
        </ArkRadioGroup.Item>
      );
    }
  );

  const RadioIndicatorBase = forwardRef<HTMLDivElement, RadioIndicatorPropsArk>((props, ref) => {
    return (
      <ArkRadioGroup.ItemControl ref={ref as React.Ref<HTMLDivElement>}>
        <ArkRadioGroup.ItemIndicator />
        {props.children}
      </ArkRadioGroup.ItemControl>
    );
  });

  return {
    Context,
    RadioGroup: memoWithDisplayName(RadioGroupBase, 'RadioGroup'),
    RadioItem: memoWithDisplayName(RadioItemBase, 'RadioItem'),
    RadioIndicator: memoWithDisplayName(RadioIndicatorBase, 'RadioIndicator'),
  };
}

// ============================================================================
// Ark UI Tabs
// ============================================================================

export interface TabsPropsArk<T extends ValueType> {
  defaultValue?: T;
  value?: T;
  onValueChange?: (value: T) => void;
  children: React.ReactNode;
}

export interface TabPropsArk<T extends ValueType> {
  value: T;
  disabled?: boolean;
  children: React.ReactNode;
}

export interface TabListPropsArk {
  children: React.ReactNode;
}

export interface TabPanelPropsArk<T extends ValueType> {
  value: T;
  children: React.ReactNode;
}

interface TabsContextValueArk<T extends ValueType> {
  value?: T;
  onValueChange?: (value: T) => void;
}

function createTabsContext<T extends ValueType>() {
  return createContext<TabsContextValueArk<T> | undefined>(undefined);
}

export interface TabsFactoryOptionsArk<T extends ValueType> extends FactoryOptions<T> {}

/**
 * Creates type-safe Tabs using Ark UI.
 */
export function createTypedTabsArk<T extends ValueType>(options: TabsFactoryOptionsArk<T> = {}) {
  const Context = createTabsContext<T>();
  const { parseValue: userParseValue } = options;

  const TabsBase = forwardRef<HTMLDivElement, TabsPropsArk<T>>(
    ({ defaultValue, value, onValueChange, children }, ref) => {
      const parseValue = useMemo(() => createTypeParser(userParseValue), [userParseValue]);

      const handleValueChange = useCallback(
        (details: { value: string }) => {
          const parsed = parseValue(details.value);
          onValueChange?.(parsed);
        },
        [onValueChange, parseValue]
      );

      return (
        <Context.Provider value={{ value, onValueChange }}>
          <ArkTabs.Root
            ref={ref as React.Ref<HTMLDivElement>}
            defaultValue={defaultValue !== undefined ? String(defaultValue) : undefined}
            value={value !== undefined ? String(value) : undefined}
            onValueChange={handleValueChange}
          >
            {children}
          </ArkTabs.Root>
        </Context.Provider>
      );
    }
  );

  const TabListBase = forwardRef<HTMLDivElement, TabListPropsArk>(({ children }, ref) => {
    return <ArkTabs.List ref={ref as React.Ref<HTMLDivElement>}>{children}</ArkTabs.List>;
  });

  const TabBase = forwardRef<HTMLButtonElement, TabPropsArk<T>>(
    ({ value: tabValue, disabled, children }, ref) => {
      return (
        <ArkTabs.Trigger ref={ref as React.Ref<HTMLButtonElement>} value={String(tabValue)} disabled={disabled}>
          {children}
        </ArkTabs.Trigger>
      );
    }
  );

  const TabPanelBase = forwardRef<HTMLDivElement, TabPanelPropsArk<T>>(
    ({ value: panelValue, children }, ref) => {
      return (
        <ArkTabs.Content ref={ref as React.Ref<HTMLDivElement>} value={String(panelValue)}>
          {children}
        </ArkTabs.Content>
      );
    }
  );

  return {
    Context,
    Tabs: memoWithDisplayName(TabsBase, 'Tabs'),
    TabList: memoWithDisplayName(TabListBase, 'TabList'),
    Tab: memoWithDisplayName(TabBase, 'Tab'),
    TabPanel: memoWithDisplayName(TabPanelBase, 'TabPanel'),
  };
}

// ============================================================================
// Re-export types
// ============================================================================

export type {
  ValueType,
  FactoryOptions,
};
