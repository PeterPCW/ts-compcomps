/**
 * Ref type utilities for type-safe component refs
 *
 * Provides mapping from component names to their DOM element types.
 */

import React from 'react';

/**
 * Maps component names to their DOM element types
 */
export type ElementRefMap = {
  // Radio Group
  RadioGroup: HTMLDivElement;
  RadioItem: HTMLButtonElement;
  RadioIndicator: HTMLSpanElement;

  // Tabs
  Tabs: HTMLDivElement;
  TabList: HTMLDivElement;
  Tab: HTMLButtonElement;
  TabPanel: HTMLDivElement;

  // Segmented Control
  SegmentedControl: HTMLDivElement;
  SegmentedControlItem: HTMLButtonElement;

  // Stepper
  Stepper: HTMLDivElement;
  StepperItem: HTMLButtonElement;
  StepperPrevious: HTMLButtonElement;
  StepperNext: HTMLButtonElement;

  // Accordion (optional)
  Accordion: HTMLDivElement;
  AccordionItem: HTMLDivElement;
  AccordionTrigger: HTMLButtonElement;
  AccordionContent: HTMLDivElement;

  // Checkbox (optional)
  Checkbox: HTMLButtonElement;
  CheckboxGroup: HTMLDivElement;

  // Select (optional)
  Select: HTMLButtonElement;
  SelectContent: HTMLDivElement;
  SelectItem: HTMLDivElement;
};

/**
 * Gets the proper ref type for a component
 */
export type GetRef<T extends keyof ElementRefMap> = React.Ref<ElementRefMap[T]>;

/**
 * Creates a type-safe ref caster for a component
 */
export function castRef<T extends keyof ElementRefMap>(
  ref: React.Ref<any>
): GetRef<T> {
  return ref as GetRef<T>;
}
