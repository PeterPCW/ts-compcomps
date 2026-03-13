/**
 * Accordion Component
 *
 * Requires: npm install @radix-ui/react-accordion
 *
 * @example
 * ```tsx
 * import { createTypedAccordion } from 'ts-compcomps/accordion';
 *
 * const Accordion = createTypedAccordion();
 *
 * <Accordion.Accordion>
 *   <Accordion.AccordionItem value="item-1">
 *     <Accordion.AccordionTrigger>What is this?</Accordion.AccordionTrigger>
 *     <Accordion.AccordionContent>It's a type-safe accordion!</Accordion.AccordionContent>
 *   </Accordion.AccordionItem>
 * </Accordion.Accordion>
 * ```
 */

import React, { createContext, useContext, forwardRef, useCallback } from 'react';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { memoWithDisplayName } from './utils';

// ============================================================================
// Types
// ============================================================================

export interface AccordionProps {
  children: React.ReactNode;
  defaultValue?: string | string[];
  value?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  collapsible?: boolean;
  disabled?: boolean;
}

export interface AccordionItemProps {
  value: string;
  disabled?: boolean;
  children: React.ReactNode;
}

export interface AccordionTriggerProps {
  children: React.ReactNode;
}

export interface AccordionContentProps {
  children: React.ReactNode;
}

export type AccordionContextValue = {
  value?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  disabled?: boolean;
};

export function createAccordionContext(): React.Context<AccordionContextValue | undefined> {
  return createContext<AccordionContextValue | undefined>(undefined);
}

// ============================================================================
// Utility
// ============================================================================

// memoWithDisplayName imported from ./utils

// ============================================================================
// Factory
// ============================================================================

export function createTypedAccordion(): {
  Context: React.Context<AccordionContextValue | undefined>;
  Accordion: React.ComponentType<AccordionProps> & { displayName: string };
  AccordionItem: React.ComponentType<AccordionItemProps> & { displayName: string };
  AccordionTrigger: React.ComponentType<AccordionTriggerProps> & { displayName: string };
  AccordionContent: React.ComponentType<AccordionContentProps> & { displayName: string };
  useAccordionContext: () => AccordionContextValue;
} {
  const Context = createAccordionContext();

  const AccordionBase = forwardRef<HTMLDivElement, AccordionProps>(
    ({ children, defaultValue, value, onValueChange, collapsible, disabled, ...props }, ref) => {
      const handleValueChange = useCallback(
        (details: { value: string }) => {
          onValueChange?.(details.value);
        },
        [onValueChange]
      );

      return (
        <Context.Provider value={{ value, onValueChange, disabled }}>
          <AccordionPrimitive.Root
            ref={ref}
            defaultValue={defaultValue}
            value={value}
            onValueChange={handleValueChange}
            collapsible={collapsible}
            disabled={disabled}
            role="region"
            aria-label="Accordion"
            {...props}
          >
            {children}
          </AccordionPrimitive.Root>
        </Context.Provider>
      );
    }
  );

  const AccordionItemBase = forwardRef<HTMLDivElement, AccordionItemProps>(
    ({ value, disabled, children, ...props }, ref) => {
      return (
        <AccordionPrimitive.Item ref={ref} value={value} disabled={disabled} {...props}>
          {children}
        </AccordionPrimitive.Item>
      );
    }
  );

  const AccordionTriggerBase = forwardRef<HTMLButtonElement, AccordionTriggerProps>(({ children, ...props }, ref) => {
    return (
      <AccordionPrimitive.Header>
        <AccordionPrimitive.Trigger ref={ref} {...props}>
          {children}
        </AccordionPrimitive.Trigger>
      </AccordionPrimitive.Header>
    );
  });

  const AccordionContentBase = forwardRef<HTMLDivElement, AccordionContentProps>(({ children, ...props }, ref) => {
    return (
      <AccordionPrimitive.Content ref={ref} {...props}>
        {children}
      </AccordionPrimitive.Content>
    );
  });

  const useAccordionContext = () => {
    const context = useContext(Context);
    if (!context) {
      throw new Error('useAccordionContext must be used within Accordion');
    }
    return context;
  };

  return {
    Context,
    Accordion: memoWithDisplayName(AccordionBase, 'Accordion'),
    AccordionItem: memoWithDisplayName(AccordionItemBase, 'AccordionItem'),
    AccordionTrigger: memoWithDisplayName(AccordionTriggerBase, 'AccordionTrigger'),
    AccordionContent: memoWithDisplayName(AccordionContentBase, 'AccordionContent'),
    useAccordionContext,
  };
}
