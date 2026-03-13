/**
 * Type Safety Tests
 *
 * These tests verify that the library provides proper compile-time type safety.
 * They should FAIL TypeScript compilation when uncommented if the library is working correctly.
 *
 * To run type tests:
 * 1. Uncomment the code below
 * 2. Run `npx tsc --noEmit` - it should fail with type errors
 * 3. Comment out again to restore passing state
 */

import { describe, it, expect } from 'vitest';
import { createTypedRadioGroup, createTypedTabs, createTypedSegmentedControl, createTypedStepper } from '../index';

describe('Type Safety Compile-time Verification', () => {
  it('should compile valid type definitions', () => {

// ============================================================================
// Verification - These should all compile correctly
// ============================================================================

// Correct usage with string literal union
const StatusRadio = createTypedRadioGroup<'draft' | 'published' | 'archived'>();
const StatusRadioElement = (
  <StatusRadio.RadioGroup value="draft" onValueChange={() => {}}>
    <StatusRadio.RadioItem value="draft">Draft</StatusRadio.RadioItem>
    <StatusRadio.RadioItem value="published">Published</StatusRadio.RadioItem>
  </StatusRadio.RadioGroup>
);

// Correct usage with string type
const StringRadio = createTypedRadioGroup<string>();
const StringRadioElement = (
  <StringRadio.RadioGroup value="test" onValueChange={() => {}}>
    <StringRadio.RadioItem value="test">Test</StringRadio.RadioItem>
  </StringRadio.RadioGroup>
);

// Correct usage with number type and parseValue
const NumberRadio = createTypedRadioGroup<number>({ parseValue: (v) => Number(v) });
const NumberRadioElement = (
  <NumberRadio.RadioGroup value={1} onValueChange={() => {}}>
    <NumberRadio.RadioItem value={1}>One</NumberRadio.RadioItem>
    <NumberRadio.RadioItem value={2}>Two</NumberRadio.RadioItem>
  </NumberRadio.RadioGroup>
);

// Correct usage with Tabs
const PageTabs = createTypedTabs<'home' | 'about' | 'contact'>();
const PageTabsElement = (
  <PageTabs.Tabs defaultValue="home">
    <PageTabs.TabList aria-label="Pages">
      <PageTabs.Tab value="home">Home</PageTabs.Tab>
      <PageTabs.Tab value="about">About</PageTabs.Tab>
    </PageTabs.TabList>
    <PageTabs.TabPanel value="home">Home content</PageTabs.TabPanel>
    <PageTabs.TabPanel value="about">About content</PageTabs.TabPanel>
  </PageTabs.Tabs>
);

// Correct usage with SegmentedControl
const PeriodControl = createTypedSegmentedControl<'day' | 'week' | 'month'>();
const PeriodControlElement = (
  <PeriodControl.SegmentedControl defaultValue="week">
    <PeriodControl.SegmentedControlItem value="day">Day</PeriodControl.SegmentedControlItem>
    <PeriodControl.SegmentedControlItem value="week">Week</PeriodControl.SegmentedControlItem>
    <PeriodControl.SegmentedControlItem value="month">Month</PeriodControl.SegmentedControlItem>
  </PeriodControl.SegmentedControl>
);

// Correct usage with Stepper
const NumberStepper = createTypedStepper<number>();
const NumberStepperElement = (
  <NumberStepper.Stepper value={1} min={0} max={5} step={1} onValueChange={() => {}}>
    <NumberStepper.StepperItem value={0}>Step 0</NumberStepper.StepperItem>
    <NumberStepper.StepperItem value={1}>Step 1</NumberStepper.StepperItem>
    <NumberStepper.StepperPrevious>Previous</NumberStepper.StepperPrevious>
    <NumberStepper.StepperNext>Next</NumberStepper.StepperNext>
  </NumberStepper.Stepper>
);

// Verify all elements compile (this is a compile-time check)
    expect(StatusRadioElement).toBeDefined();
    expect(StringRadioElement).toBeDefined();
    expect(NumberRadioElement).toBeDefined();
    expect(PageTabsElement).toBeDefined();
    expect(PeriodControlElement).toBeDefined();
    expect(NumberStepperElement).toBeDefined();
  });
});
