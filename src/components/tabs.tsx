/**
 * Tabs Component
 *
 * Type-safe Tabs compound component built on Radix UI.
 */

import React, { createContext, useContext, forwardRef, useCallback, useMemo } from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { memoWithDisplayName, createTypeParser, validateControlledUncontrolled } from '../utils';
import type { ValueType, FactoryOptions, Backend } from './types';

// ============================================================================
// Types
// ============================================================================

export interface TabsProps<T extends ValueType> extends Omit<React.HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'value' | 'onChange'> {
  defaultValue?: T;
  value?: T;
  onValueChange?: (value: T) => void;
  orientation?: 'horizontal' | 'vertical';
  dir?: 'ltr' | 'rtl';
  children?: React.ReactNode;
  activationMode?: 'automatic' | 'manual';
}

export interface TabProps<T extends ValueType> extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'value'> {
  value: T;
  disabled?: boolean;
  children?: React.ReactNode;
}

export interface TabListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  children?: React.ReactNode;
  'aria-label'?: string;
}

export interface TabPanelProps<T extends ValueType> extends Omit<React.HTMLAttributes<HTMLDivElement>, 'value'> {
  value: T;
  children?: React.ReactNode;
}

export interface TabsContextValue<T extends ValueType> {
  value?: T;
  onValueChange?: (value: T) => void;
  parseValue: (value: string) => T;
}

export function createTabsContext<T extends ValueType>() {
  return createContext<TabsContextValue<T> | undefined>(undefined);
}

export interface TabsFactoryOptions<T extends ValueType> extends FactoryOptions<T> {
  /**
   * UI library backend to use. Defaults to 'radix'.
   */
  backend?: Backend;
}

// ============================================================================
// Factory
// ============================================================================

/**
 * Creates type-safe Tabs.
 *
 * @example
 * ```tsx
 * type TabId = 'home' | 'about' | 'contact';
 * const MyTabs = createTypedTabs<TabId>();
 *
 * <MyTabs.Tabs defaultValue="home">
 *   <MyTabs.TabList aria-label="Navigation">
 *     <MyTabs.Tab value="home">Home</MyTabs.Tab>
 *   </MyTabs.TabList>
 *   <MyTabs.TabPanel value="home">Home content</MyTabs.TabPanel>
 * </MyTabs.Tabs>
 * ```
 *
 * @example with backend
 * ```tsx
 * // Use Ark UI backend
 * import { createTypedTabs } from 'ts-compcomps/ark';
 * const MyTabs = createTypedTabs<TabId>();
 * ```
 */
export function createTypedTabs<T extends ValueType>(options: TabsFactoryOptions<T> = {}) {
  const { backend = 'radix' } = options;

  // Warn if non-default backend is selected (direct imports recommended)
  if (backend !== 'radix') {
    console.warn(
      `[Tabs] Backend '${backend}' is not directly supported in the main export. ` +
      `Import from 'ts-compcomps/${backend}' for ${backend.toUpperCase()} UI support.`
    );
  }

  const Context = createTabsContext<T>();
  const { parseValue: userParseValue } = options;

  const TabsBase = forwardRef<HTMLDivElement, TabsProps<T>>(
    ({ defaultValue, value, onValueChange, children, orientation, dir, activationMode, ...props }, ref) => {
      // Validate controlled/uncontrolled usage
      validateControlledUncontrolled({
        value,
        defaultValue,
        componentName: 'Tabs',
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
          <TabsPrimitive.Root
            ref={ref as React.Ref<HTMLDivElement>}
            defaultValue={defaultValue !== undefined ? String(defaultValue) : undefined}
            value={value !== undefined ? String(value) : undefined}
            onValueChange={handleValueChange}
            orientation={orientation}
            dir={dir}
            activationMode={activationMode}
            {...props}
          >
            {children}
          </TabsPrimitive.Root>
        </Context.Provider>
      );
    }
  );

  const TabListBase = forwardRef<HTMLDivElement, TabListProps>(({ children, 'aria-label': ariaLabel, ...props }, ref) => {
    return (
      <TabsPrimitive.List ref={ref as React.Ref<HTMLDivElement>} aria-label={ariaLabel} {...props}>
        {children}
      </TabsPrimitive.List>
    );
  });

  const TabBase = forwardRef<HTMLButtonElement, TabProps<T>>(
    ({ value: tabValue, disabled, children, ...props }, ref) => {
      return (
        <TabsPrimitive.Trigger ref={ref as React.Ref<HTMLButtonElement>} value={String(tabValue)} disabled={disabled} {...props}>
          {children}
        </TabsPrimitive.Trigger>
      );
    }
  );

  const TabPanelBase = forwardRef<HTMLDivElement, TabPanelProps<T>>(
    ({ value: panelValue, children, ...props }, ref) => {
      return (
        <TabsPrimitive.Content ref={ref as React.Ref<HTMLDivElement>} value={String(panelValue)} {...props}>
          {children}
        </TabsPrimitive.Content>
      );
    }
  );

  // Aliases
  const TriggerBase = TabBase;
  const ContentBase = TabPanelBase;

  const useTabsContext = () => {
    const context = useContext(Context);
    if (!context) {
      throw new Error('useTabsContext must be used within Tabs');
    }
    return context;
  };

  return {
    Context,
    Tabs: memoWithDisplayName(TabsBase, 'Tabs'),
    TabList: memoWithDisplayName(TabListBase, 'TabList'),
    Tab: memoWithDisplayName(TabBase, 'Tab'),
    TabPanel: memoWithDisplayName(TabPanelBase, 'TabPanel'),
    Trigger: memoWithDisplayName(TriggerBase, 'Trigger'),
    Content: memoWithDisplayName(ContentBase, 'Content'),
    useTabsContext,
  };
}
