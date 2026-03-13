/**
 * Kobalte Backend for Compound Component Type Safety Library
 *
 * This module provides Kobalte implementations of the factory functions.
 * Kobalte is a modern headless UI library for React.
 *
 * @example
 * ```tsx
 * import { createTypedRadioGroup } from 'ts-compcomps';
 * // Or with explicit backend:
 * import { createTypedRadioGroup } from 'ts-compcomps/kobalte';
 *
 * type Status = 'draft' | 'published';
 * const StatusRadio = createTypedRadioGroupKobalte<Status>();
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
import * as KobalteRadioGroup from '@kobalte/core/radio-group';
import * as KobalteTabs from '@kobalte/core/tabs';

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
  const memoized = memo(component) as React.MemoExoticComponent<T> & { displayName: string };
  memoized.displayName = name;
  return memoized;
}

// ============================================================================
// Kobalte Radio Group
// ============================================================================

export interface RadioGroupPropsKobalte<T extends ValueType> {
  value?: T;
  onValueChange?: (value: T) => void;
  defaultValue?: T;
  children: React.ReactNode;
  disabled?: boolean;
}

export interface RadioItemPropsKobalte<T extends ValueType> {
  value: T;
  children: React.ReactNode;
  disabled?: boolean;
}

export interface RadioIndicatorPropsKobalte {
  children?: React.ReactNode;
}

interface RadioGroupContextValueKobalte<T extends ValueType> {
  value?: T;
  onValueChange?: (value: T) => void;
}

function createRadioGroupContext<T extends ValueType>() {
  return createContext<RadioGroupContextValueKobalte<T> | undefined>(undefined);
}

export interface RadioGroupFactoryOptionsKobalte<T extends ValueType> extends FactoryOptions<T> {}

/**
 * Creates a type-safe RadioGroup using Kobalte.
 */
export function createTypedRadioGroupKobalte<T extends ValueType>(
  options: RadioGroupFactoryOptionsKobalte<T> = {}
) {
  const Context = createRadioGroupContext<T>();
  const { parseValue: userParseValue } = options;

  const RadioGroupBase = forwardRef<HTMLDivElement, RadioGroupPropsKobalte<T>>(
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
          <KobalteRadioGroup.Root
            value={value !== undefined ? String(value) : undefined}
            onValueChange={handleValueChange}
            defaultValue={defaultValue !== undefined ? String(defaultValue) : undefined}
            disabled={disabled}
          >
            {children}
          </KobalteRadioGroup.Root>
        </Context.Provider>
      );
    }
  );

  const RadioItemBase = forwardRef<HTMLButtonElement, RadioItemPropsKobalte<T>>(
    ({ value: itemValue, children, disabled }, ref) => {
      return (
        <KobalteRadioGroup.Item ref={ref} value={String(itemValue)} disabled={disabled}>
          {children}
        </KobalteRadioGroup.Item>
      );
    }
  );

  const RadioIndicatorBase = forwardRef<HTMLDivElement, RadioIndicatorPropsKobalte>((props, ref) => {
    return (
      <KobalteRadioGroup.ItemIndicator ref={ref}>
        {props.children}
      </KobalteRadioGroup.ItemIndicator>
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
// Kobalte Tabs
// ============================================================================

export interface TabsPropsKobalte<T extends ValueType> {
  defaultValue?: T;
  value?: T;
  onValueChange?: (value: T) => void;
  children: React.ReactNode;
}

export interface TabPropsKobalte<T extends ValueType> {
  value: T;
  disabled?: boolean;
  children: React.ReactNode;
}

export interface TabListPropsKobalte {
  children: React.ReactNode;
}

export interface TabPanelPropsKobalte<T extends ValueType> {
  value: T;
  children: React.ReactNode;
}

interface TabsContextValueKobalte<T extends ValueType> {
  value?: T;
  onValueChange?: (value: T) => void;
}

function createTabsContext<T extends ValueType>() {
  return createContext<TabsContextValueKobalte<T> | undefined>(undefined);
}

export interface TabsFactoryOptionsKobalte<T extends ValueType> extends FactoryOptions<T> {}

/**
 * Creates type-safe Tabs using Kobalte.
 */
export function createTypedTabsKobalte<T extends ValueType>(options: TabsFactoryOptionsKobalte<T> = {}) {
  const Context = createTabsContext<T>();
  const { parseValue: userParseValue } = options;

  const TabsBase = forwardRef<HTMLDivElement, TabsPropsKobalte<T>>(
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
          <KobalteTabs.Root
            value={value !== undefined ? String(value) : undefined}
            onValueChange={handleValueChange}
            defaultValue={defaultValue !== undefined ? String(defaultValue) : undefined}
          >
            {children}
          </KobalteTabs.Root>
        </Context.Provider>
      );
    }
  );

  const TabListBase = forwardRef<HTMLDivElement, TabListPropsKobalte>(({ children }, ref) => {
    return <KobalteTabs.List ref={ref}>{children}</KobalteTabs.List>;
  });

  const TabBase = forwardRef<HTMLButtonElement, TabPropsKobalte<T>>(
    ({ value: tabValue, disabled, children }, ref) => {
      return (
        <KobalteTabs.Trigger ref={ref} value={String(tabValue)} disabled={disabled}>
          {children}
        </KobalteTabs.Trigger>
      );
    }
  );

  const TabPanelBase = forwardRef<HTMLDivElement, TabPanelPropsKobalte<T>>(
    ({ value: panelValue, children }, ref) => {
      return (
        <KobalteTabs.Content ref={ref} value={String(panelValue)}>
          {children}
        </KobalteTabs.Content>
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
