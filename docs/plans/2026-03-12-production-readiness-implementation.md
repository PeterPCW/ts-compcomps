# ts-compcomps Production Readiness Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Elevate all architectural dimensions to 8/10 by fixing type safety, adding backend abstraction, improving error resilience, updating docs, and enhancing the playground.

**Architecture:**
- Extract shared utilities (parsers, refs, validation) to new files in `src/utils/`
- Refactor factories to accept `backend` parameter, delegating to Radix/Ark/Kobalte implementations
- Add dev-mode validation utilities
- Update documentation and playground

**Tech Stack:** TypeScript, React, Radix UI, Ark UI, Kobalte, Vitest

---

## Phase 1: Shared Utilities (Foundation)

### Task 1: Create Ref Type Utilities

**Files:**
- Create: `src/utils/refs.ts`

**Step 1: Write the test**

```typescript
// src/__tests__/refs.test.ts
import { describe, it, expect } from 'vitest';
import type { ElementRefMap, GetRef } from '../utils/refs';

describe('ElementRefMap', () => {
  it('should have correct element type for RadioItem', () => {
    type Expected = HTMLButtonElement;
    type Actual = ElementRefMap['RadioItem'];
    expectTypeOf<Actual>().toEqualTypeOf<Expected>();
  });

  it('should have correct element type for Tabs', () => {
    type Expected = HTMLDivElement;
    type Actual = ElementRefMap['Tabs'];
    expectTypeOf<Actual>().toEqualTypeOf<Expected>();
  });
});
```

**Step 2: Run test to verify it fails**

Run: `npm test -- --run src/__tests__/refs.test.ts`
Expected: FAIL - file not found

**Step 3: Write implementation**

```typescript
// src/utils/refs.ts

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
```

**Step 4: Run test to verify it passes**

Run: `npm test -- --run src/__tests__/refs.test.ts`
Expected: PASS

**Step 5: Commit**

```bash
git add src/utils/refs.ts src/__tests__/refs.test.ts
git commit -m "feat(utils): add ref type utilities for type-safe refs"
```

---

### Task 2: Create Parser Utilities

**Files:**
- Create: `src/utils/parsers.ts`

**Step 1: Write the test**

```typescript
// src/__tests__/parsers.test.ts
import { describe, it, expect } from 'vitest';
import { createTypeParser, createTypeSerializer } from '../utils/parsers';

describe('createTypeParser', () => {
  it('should use provided parseValue function', () => {
    const parser = createTypeParser({ parseValue: (v) => Number(v) });
    expect(parser('42')).toBe(42);
  });

  it('should default to string cast for string types', () => {
    const parser = createTypeParser();
    expect(parser('hello')).toBe('hello');
  });
});

describe('createTypeSerializer', () => {
  it('should use provided serializeValue function', () => {
    const serializer = createTypeSerializer({ serializeValue: (v) => v.toString() });
    expect(serializer(42)).toBe('42');
  });

  it('should default to String for string types', () => {
    const serializer = createTypeSerializer();
    expect(serializer('hello')).toBe('hello');
  });
});
```

**Step 2: Run test to verify it fails**

Run: `npm test -- --run src/__tests__/parsers.test.ts`
Expected: FAIL - file not found

**Step 3: Write implementation**

```typescript
// src/utils/parsers.ts

import type { ValueType } from '../components/types';

/**
 * Creates a parser function for converting string values to type T
 */
export function createTypeParser<T extends ValueType>(
  options?: { parseValue?: (value: string) => T }
): (value: string) => T {
  const { parseValue } = options || {};
  if (parseValue) return parseValue;
  return (value: string) => value as unknown as T;
}

/**
 * Creates a serializer function for converting type T to string
 */
export function createTypeSerializer<T extends ValueType>(
  options?: { serializeValue?: (value: T) => string }
): (value: T) => string {
  const { serializeValue } = options || {};
  if (serializeValue) return serializeValue;
  return (value: T) => String(value);
}
```

**Step 4: Run test to verify it passes**

Run: `npm test -- --run src/__tests__/parsers.test.ts`
Expected: PASS

**Step 5: Commit**

```bash
git add src/utils/parsers.ts src/__tests__/parsers.test.ts
git commit -m "feat(utils): add type parser/serializer utilities"
```

---

### Task 3: Create Validation Utilities

**Files:**
- Create: `src/utils/validation.ts`

**Step 1: Write the test**

```typescript
// src/__tests__/validation.test.ts
import { describe, it, vi, expect } from 'vitest';
import { validateValue, validateControlledUncontrolled } from '../utils/validation';

describe('validateValue', () => {
  it('should warn if value not in allowedValues', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

    validateValue({
      value: 'invalid',
      allowedValues: ['valid1', 'valid2'],
      componentName: 'TestComponent',
    });

    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining('not in allowed values')
    );
    warn.mockRestore();
  });

  it('should not warn in production', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const originalEnv = process.env.NODE_ENV;
    process.env.NODE_ENV = 'production';

    validateValue({
      value: 'invalid',
      allowedValues: ['valid1'],
      componentName: 'TestComponent',
    });

    expect(warn).not.toHaveBeenCalled();
    process.env.NODE_ENV = originalEnv;
    warn.mockRestore();
  });
});

describe('validateControlledUncontrolled', () => {
  it('should warn if both value and defaultValue provided', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

    validateControlledUncontrolled({
      value: 'test',
      defaultValue: 'default',
      componentName: 'TestComponent',
    });

    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining('defaultValue')
    );
    warn.mockRestore();
  });
});
```

**Step 2: Run test to verify it fails**

Run: `npm test -- --run src/__tests__/validation.test.ts`
Expected: FAIL - file not found

**Step 3: Write implementation**

```typescript
// src/utils/validation.ts

import type { ValueType } from '../components/types';

/**
 * Validates that a value is in the allowed values list
 * Only runs in development mode
 */
export function validateValue<T extends ValueType>(options: {
  value?: T;
  allowedValues?: T[];
  componentName: string;
  propName?: string;
}): void {
  if (process.env.NODE_ENV !== 'production') {
    const { value, allowedValues, componentName, propName = 'value' } = options;

    if (value !== undefined && allowedValues && !allowedValues.includes(value)) {
      console.warn(
        `[${componentName}] ${propName} "${value}" is not in allowed values. ` +
        `Allowed: ${allowedValues.join(', ')}`
      );
    }
  }
}

/**
 * Validates that controlled and uncontrolled props aren't both provided
 * Only runs in development mode
 */
export function validateControlledUncontrolled(options: {
  value?: unknown;
  defaultValue?: unknown;
  componentName: string;
  controlledPropName?: string;
  uncontrolledPropName?: string;
}): void {
  if (process.env.NODE_ENV !== 'production') {
    const { value, defaultValue, componentName, controlledPropName = 'value', uncontrolledPropName = 'defaultValue' } = options;

    if (value !== undefined && defaultValue !== undefined) {
      console.warn(
        `[${componentName}] Both "${controlledPropName}" and "${uncontrolledPropName}" provided. ` +
        `"${uncontrolledPropName}" will be ignored. Use either controlled or uncontrolled, not both.`
      );
    }
  }
}
```

**Step 4: Run test to verify it passes**

Run: `npm test -- --run src/__tests__/validation.test.ts`
Expected: PASS

**Step 5: Commit**

```bash
git add src/utils/validation.ts src/__tests__/validation.test.ts
git commit -m "feat(utils): add dev-mode validation utilities"
```

---

### Task 4: Update utils.ts Exports

**Files:**
- Modify: `src/utils.ts`

**Step 1: Read current exports**

Run: `cat src/utils.ts`

**Step 2: Update to export new utilities**

```typescript
// Add to existing exports in src/utils.ts

export { createTypeParser, createTypeSerializer } from './parsers';
export { castRef, type ElementRefMap, type GetRef } from './refs';
export { validateValue, validateControlledUncontrolled } from './validation';
```

**Step 3: Run tests to verify**

Run: `npm test -- --run`
Expected: All tests pass

**Step 4: Commit**

```bash
git add src/utils.ts
git commit -m "feat(utils): export new utilities from main utils"
```

---

## Phase 2: Fix Type Safety in Components

### Task 5: Fix RadioGroup Type Safety

**Files:**
- Modify: `src/components/radio-group.tsx:100-137`

**Step 1: Read current implementation**

Run: `cat src/components/radio-group.tsx`

**Step 2: Update imports to use new utilities**

Add to imports:
```typescript
import { createTypeParser } from '../utils/parsers';
import { validateValue, validateControlledUncontrolled } from '../utils/validation';
```

**Step 3: Update RadioGroupBase to add validation**

In RadioGroupBase:
```typescript
const RadioGroupBase = forwardRef<HTMLDivElement, RadioGroupProps<T>>(
  ({ value, onValueChange, defaultValue, children, ...props }, ref) => {
    validateControlledUncontrolled({
      value,
      defaultValue,
      componentName: 'RadioGroup',
    });
    // ... rest of implementation
  }
);
```

**Step 4: Replace `as any` with proper types**

Change:
```typescript
// Before
ref={ref as any}
{...(props as any)}

// After
ref={ref as React.Ref<HTMLDivElement>}
{...props}
```

**Step 5: Run tests to verify**

Run: `npm test -- --run src/__tests__/factory.test.tsx`
Expected: PASS

**Step 6: Commit**

```bash
git add src/components/radio-group.tsx
git commit -m "fix(radio-group): eliminate as any casts, add validation"
```

---

### Task 6: Fix Tabs Type Safety

**Files:**
- Modify: `src/components/tabs.tsx`

**Step 1: Repeat same pattern as RadioGroup**
- Import new utilities
- Add validation in TabsBase
- Replace all `as any` with proper types

**Step 2: Run tests**

Run: `npm test -- --run`
Expected: PASS

**Step 3: Commit**

```bash
git add src/components/tabs.tsx
git commit -m "fix(tabs): eliminate as any casts, add validation"
```

---

### Task 7: Fix SegmentedControl Type Safety

**Files:**
- Modify: `src/components/segmented-control.tsx`

**Step 1-3: Same pattern as above**

**Step 2: Run tests**

Run: `npm test -- --run`
Expected: PASS

**Step 3: Commit**

```bash
git add src/components/segmented-control.tsx
git commit -m "fix(segmented-control): eliminate as any casts, add validation"
```

---

### Task 8: Fix Stepper Type Safety

**Files:**
- Modify: `src/components/stepper.tsx`

**Step 1: Also fix the double-state issue**

Current:
```typescript
const [internalValue, setInternalValue] = useState<T | undefined>(defaultValue);
const currentValue = value !== undefined ? value : internalValue;
```

This is correct controlled/uncontrolled pattern - keep it but add validation.

**Step 2: Run tests**

Run: `npm test -- --run`
Expected: PASS

**Step 3: Commit**

```bash
git add src/components/stepper.tsx
git commit -m "fix(stepper): eliminate as any casts, add validation"
```

---

### Task 9: Fix Optional Components Type Safety

**Files:**
- Modify: `src/components/accordion.tsx`
- Modify: `src/components/checkbox.tsx`
- Modify: `src/components/select.tsx`

**Step 1: Apply same pattern to each**

**Step 2: Run tests**

Run: `npm test -- --run`
Expected: PASS

**Step 3: Commit**

```bash
git add src/components/accordion.tsx src/components/checkbox.tsx src/components/select.tsx
git commit -m "fix(optional): eliminate as any casts in accordion, checkbox, select"
```

---

## Phase 3: Backend Abstraction

### Task 10: Add Backend Type and Parameter to RadioGroup

**Files:**
- Modify: `src/components/radio-group.tsx`
- Create: `src/components/radio-group-ark.tsx` (move Ark logic here)
- Create: `src/components/radio-group-kobalte.tsx` (move Kobalte logic here)

**Step 1: Add Backend type to types.ts**

```typescript
// src/components/types.ts - add
export type Backend = 'radix' | 'ark' | 'kobalte';
```

**Step 2: Modify RadioGroup factory to accept backend**

```typescript
// In radio-group.tsx
export interface RadioGroupFactoryOptions<T extends ValueType> extends FactoryOptions<T> {
  backend?: Backend;
}

export function createTypedRadioGroup<T extends ValueType>(options: RadioGroupFactoryOptions<T> = {}) {
  const { backend = 'radix' } = options;

  switch (backend) {
    case 'ark':
      return createArkRadioGroup<T>(options);
    case 'kobalte':
      return createKobalteRadioGroup<T>(options);
    case 'radix':
    default:
      return createRadixRadioGroup<T>(options);
  }
}
```

**Step 3: Run tests**

Run: `npm test -- --run`
Expected: PASS

**Step 4: Commit**

```bash
git add src/components/types.ts src/components/radio-group.tsx
git commit -m "feat(radio-group): add backend parameter for Radix/Ark/Kobalte"
```

---

### Task 11: Add Backend Parameter to Tabs

**Files:**
- Modify: `src/components/tabs.tsx`

**Step 1: Same pattern as RadioGroup**

**Step 2: Run tests**

Run: `npm test -- --run`
Expected: PASS

**Step 3: Commit**

```bash
git add src/components/tabs.tsx
git commit -m "feat(tabs): add backend parameter for Radix/Ark/Kobalte"
```

---

### Task 12: Update Index Exports

**Files:**
- Modify: `src/index.tsx`

**Step 1: Verify exports include Backend type**

```typescript
export type { Backend } from './components/types';
```

**Step 2: Run typecheck**

Run: `npm run typecheck`
Expected: No errors

**Step 3: Commit**

```bash
git add src/index.tsx
git commit -m "feat(index): export Backend type"
```

---

## Phase 4: Fix Documentation

### Task 13: Fix Import Path Errors in Docstrings

**Files:**
- Modify: `src/ark.tsx`
- Modify: `src/kobalte.tsx`

**Step 1: Fix ark.tsx docstring example**

Change from:
```typescript
* import { createTypedRadioGroupArk } from 'compound-component-typesafety/ark';
```
To:
```typescript
* import { createTypedRadioGroup } from 'ts-compcomps';
* // Or with explicit backend:
* import { createTypedRadioGroup } from 'ts-compcomps/radix';
```

Or keep as:
```typescript
* import { createTypedRadioGroupArk } from 'ts-compcomps/ark';
```

**Step 2: Same for kobalte.tsx**

**Step 3: Commit**

```bash
git add src/ark.tsx src/kobalte.tsx
git commit -m "docs: fix import paths in docstrings"
```

---

### Task 14: Add Accessibility Section to README

**Files:**
- Modify: `README.md`

**Step 1: Add accessibility section after existing content**

```markdown
## Accessibility

This library leverages Radix UI primitives, which provide comprehensive accessibility out of the box.

### Keyboard Navigation

All components support full keyboard navigation:

**RadioGroup / SegmentedControl**:
- `Arrow Left/Right` / `Arrow Up/Down`: Navigate between items
- `Home` / `End`: Jump to first/last item
- `Enter` / `Space`: Select item

**Tabs**:
- `Arrow Left/Right`: Navigate between tabs
- `Home` / `End`: Jump to first/last tab
- `Enter` / `Space`: Activate tab

**Accordion**:
- `Enter` / `Space`: Toggle item
- `Tab`: Move between accordion items

**Select**:
- `Arrow Up/Down`: Navigate options
- `Enter` / `Space`: Open/select
- `Escape`: Close
- `Home` / `End`: Jump to first/last

### ARIA Attributes

Radix automatically applies appropriate ARIA attributes:
- `role`: The appropriate ARIA role (radio, tab, listbox, etc.)
- `aria-checked`: For radio/checkbox items
- `aria-selected`: For tabs and select items
- `aria-expanded`: For accordion/trigger, select
- `aria-controls`: Links trigger to content
- `aria-label`: For labeled groups
- `aria-labelledby`: For labeled content

### Focus Management

- Automatic focus management on open/close
- Return focus to trigger on close (for popups/selects)
- Visible focus indicators
```

**Step 2: Commit**

```bash
git add README.md
git commit -m "docs: add accessibility section with keyboard navigation"
```

---

### Task 15: Create Accessibility Doc

**Files:**
- Create: `docs/accessibility.md`

**Step 1: Write comprehensive accessibility guide**

```markdown
# Accessibility Guide

## Overview

ts-compcomps provides accessible components by leveraging Radix UI primitives. This guide explains what's provided and how to enhance accessibility.

## What Radix Provides

### Built-in Accessibility
- Full WAI-ARIA compliance
- Keyboard navigation
- Focus management
- Screen reader announcements
- RTL support

### Component-Specific Features

#### RadioGroup
- Role: radiogroup
- Keyboard: Arrow keys navigate, Enter/Space selects
- Focus: Auto-focuses selected item
- Screen reader: Announces selection changes

#### Tabs
- Role: tablist, tab, tabpanel
- Keyboard: Arrow keys navigate, Enter/Space activates
- Focus: Tabs focusable, panels not in tab order
- Screen reader: Announces tab changes

#### SegmentedControl (ToggleGroup)
- Role: group, radio
- Keyboard: Arrow keys navigate
- Screen reader: Announces selection

#### Accordion
- Role: region, button
- Keyboard: Enter/Space toggles
- Screen reader: Announces expanded state

#### Select
- Role: listbox, option
- Keyboard: Full combobox navigation
- Focus: Trap focus in popup
- Screen reader: Announces options

## Enhancing Accessibility

### Adding Labels

```tsx
<RadioGroup.RadioGroup aria-label="Payment method">
  <RadioGroup.RadioItem value="card">Credit Card</RadioGroup.RadioItem>
</RadioGroup.RadioGroup>
```

### Custom Focus Indicators

```tsx
<RadioGroup.RadioItem
  value="option"
  className="focus:ring-2 focus:ring-blue-500 focus:outline-none"
>
  Option Label
</RadioGroup.RadioItem>
```

### Error States

```tsx
<RadioGroup.RadioGroup
  value={value}
  onValueChange={setValue}
  aria-invalid={hasError}
  aria-describedby={hasError ? 'error-message' : undefined}
>
  <RadioGroup.RadioItem value="option">Option</RadioGroup.RadioItem>
</RadioGroup.RadioGroup>
{hasError && <div id="error-message">Please select an option</div>}
```

## Testing Accessibility

### Automated Testing
- Use `jest-axe` for automated a11y tests
- Include in CI pipeline

### Manual Testing
1. Navigate with keyboard only
2. Verify screen reader announcements
3. Check focus visible indicators
4. Test with high contrast mode

## Resources
- [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [Radix UI Accessibility](https://www.radix-ui.com/docs/primitives/overview/accessibility)
```

**Step 2: Commit**

```bash
git add docs/accessibility.md
git commit -m "docs: add comprehensive accessibility guide"
```

---

## Phase 5: Playground Enhancements

### Task 16: Create Backend Switcher Component

**Files:**
- Create: `playground/src/components/BackendSwitcher.tsx`

**Step 1: Write component**

```tsx
import { useState } from 'react';
import type { Backend } from '../../../src/components/types';

interface BackendSwitcherProps {
  onChange: (backend: Backend) => void;
  defaultBackend?: Backend;
}

export function BackendSwitcher({ onChange, defaultBackend = 'radix' }: BackendSwitcherProps) {
  const [backend, setBackend] = useState<Backend>(defaultBackend);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value as Backend;
    setBackend(value);
    onChange(value);
  };

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="backend-select" className="text-sm font-medium">
        Backend:
      </label>
      <select
        id="backend-select"
        value={backend}
        onChange={handleChange}
        className="px-3 py-1.5 rounded border border-gray-300 bg-white text-sm
                   focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      >
        <option value="radix">Radix UI (default)</option>
        <option value="ark">Ark UI</option>
        <option value="kobalte">Kobalte</option>
      </select>
    </div>
  );
}
```

**Step 2: Commit**

```bash
git add playground/src/components/BackendSwitcher.tsx
git commit -m "feat(playground): add backend switcher component"
```

---

### Task 17: Create Type Playground Component

**Files:**
- Create: `playground/src/components/TypePlayground.tsx`

**Step 1: Write component demonstrating type safety**

```tsx
import { createTypedRadioGroup } from '../../../src';

type Status = 'draft' | 'published' | 'archived';

export function TypePlayground() {
  const StatusRadio = createTypedRadioGroup<Status>();

  return (
    <div className="space-y-6">
      <div className="p-4 bg-green-50 rounded-lg border border-green-200">
        <h3 className="font-medium text-green-800 mb-2">With ts-compcomps</h3>
        <p className="text-sm text-green-700 mb-3">
          TypeScript catches invalid values at compile time:
        </p>
        <StatusRadio.RadioGroup defaultValue="draft">
          <StatusRadio.RadioItem value="draft">Draft</StatusRadio.RadioItem>
          <StatusRadio.RadioItem value="published">Published</StatusRadio.RadioItem>
          <StatusRadio.RadioItem value="archived">Archived</StatusRadio.RadioItem>
        </StatusRadio.RadioGroup>
        <p className="text-xs text-green-600 mt-2">
          Try changing value="draft" to value="invalid" - you'll get a TypeScript error!
        </p>
      </div>

      <div className="p-4 bg-red-50 rounded-lg border border-red-200">
        <h3 className="font-medium text-red-800 mb-2">Without ts-compcomps</h3>
        <p className="text-sm text-red-700">
          TypeScript allows invalid values - only fails at runtime:
        </p>
        <pre className="mt-2 p-2 bg-white rounded text-xs overflow-x-auto">
{`<RadioGroup.Root>
  <RadioGroup.Item value="invalid" /> {/* No error! */}
</RadioGroup.Root>`}
        </pre>
      </div>
    </div>
  );
}
```

**Step 2: Commit**

```bash
git add playground/src/components/TypePlayground.tsx
git commit -m "feat(playground): add type playground showing type safety"
```

---

### Task 18: Create Error Demo Component

**Files:**
- Create: `playground/src/components/ErrorDemo.tsx`

**Step 1: Write component demonstrating error handling**

```tsx
import { createTypedRadioGroup, ErrorBoundary } from '../../../src';
import { useState } from 'react';

type Status = 'draft' | 'published';
const StatusRadio = createTypedRadioGroup<Status>();

function WithoutProvider() {
  // This will throw: "RadioItem must be used within RadioGroup"
  return (
    <div>
      <StatusRadio.RadioItem value="draft">Draft</StatusRadio.RadioItem>
    </div>
  );
}

export function ErrorDemo() {
  const [showError, setShowError] = useState(false);

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600">
        Click the button to see ts-compcomps error handling in action:
      </p>

      <button
        onClick={() => setShowError(true)}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Trigger Error
      </button>

      {showError && (
        <ErrorBoundary
          fallback={(error, reset) => (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <h4 className="font-medium text-red-800">Caught Error!</h4>
              <p className="text-sm text-red-700 mt-1">{error.message}</p>
              <button
                onClick={reset}
                className="mt-2 px-3 py-1 bg-red-100 text-red-700 rounded text-sm
                           hover:bg-red-200"
              >
                Reset
              </button>
            </div>
          )}
        >
          <WithoutProvider />
        </ErrorBoundary>
      )}
    </div>
  );
}
```

**Step 2: Commit**

```bash
git add playground/src/components/ErrorDemo.tsx
git commit -m "feat(playground): add error demo component"
```

---

### Task 19: Create Accessibility Panel Component

**Files:**
- Create: `playground/src/components/AccessibilityPanel.tsx`

**Step 1: Write component showing ARIA attributes**

```tsx
import { useState } from 'react';

interface AriaAttribute {
  name: string;
  value: string;
}

interface AccessibilityPanelProps {
  componentName: string;
  attributes: AriaAttribute[];
}

export function AccessibilityPanel({ componentName, attributes }: AccessibilityPanelProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="border rounded-lg overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full px-4 py-2 bg-gray-100 flex items-center justify-between
                   hover:bg-gray-200"
      >
        <span className="font-medium">ARIA Attributes ({componentName})</span>
        <span className="text-gray-500">{expanded ? '▼' : '▶'}</span>
      </button>

      {expanded && (
        <div className="p-4 bg-white">
          {attributes.length === 0 ? (
            <p className="text-sm text-gray-500">No ARIA attributes to display</p>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 font-medium">Attribute</th>
                  <th className="text-left py-2 font-medium">Value</th>
                </tr>
              </thead>
              <tbody>
                {attributes.map((attr) => (
                  <tr key={attr.name} className="border-b last:border-0">
                    <td className="py-2 font-mono text-blue-600">{attr.name}</td>
                    <td className="py-2 font-mono text-green-600">{attr.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}

// Example usage with RadioGroup:
export function RadioGroupAccessibilityDemo() {
  const attributes: AriaAttribute[] = [
    { name: 'role', value: 'radiogroup' },
    { name: 'aria-checked', value: 'false' },
    { name: 'aria-label', value: 'Payment method' },
  ];

  return <AccessibilityPanel componentName="RadioGroup" attributes={attributes} />;
}
```

**Step 2: Commit**

```bash
git add playground/src/components/AccessibilityPanel.tsx
git commit -m "feat(playground): add accessibility panel component"
```

---

### Task 20: Integrate Playground Components into App

**Files:**
- Modify: `playground/src/App.tsx`

**Step 1: Import and add new components**

Add to the playground app:
- BackendSwitcher in header
- TypePlayground as tab
- ErrorDemo as tab
- AccessibilityPanel attached to demos

**Step 2: Run playground to verify**

Run: `cd playground && npm run dev`
Expected: Playground works with new components

**Step 3: Commit**

```bash
git add playground/src/App.tsx
git commit -m "feat(playground): integrate new demo components"
```

---

## Phase 6: Final Verification

### Task 21: Run Full Test Suite

**Step 1: Run all tests**

Run: `npm test -- --run`
Expected: All 62+ tests pass

**Step 2: Run typecheck**

Run: `npm run typecheck`
Expected: No errors

**Step 3: Run build**

Run: `npm run build`
Expected: Build succeeds

---

### Task 22: Update Version and Changelog

**Files:**
- Modify: `package.json`
- Create: `CHANGELOG.md` (if not exists)

**Step 1: Bump version to 0.9.0**

```json
{
  "version": "0.9.0"
}
```

**Step 2: Add changelog entry**

```markdown
## 0.9.0 (2026-03-12)

### Breaking Changes
- None

### Features
- Backend abstraction: Radix, Ark, Kobalte via factory parameter
- Playground: Backend switcher, type playground, error demo, accessibility panel

### Fixes
- Eliminated all `as any` type casts for proper type safety
- Added dev-mode validation for controlled/uncontrolled props
- Fixed import path docstrings in ark.tsx and kobalte.tsx

### Documentation
- Added accessibility section to README with keyboard navigation
- Created docs/accessibility.md guide
```

**Step 3: Commit**

```bash
git add package.json CHANGELOG.md
git commit -m "release: v0.9.0 - production readiness"
```

---

## Summary

| Phase | Tasks | Files Created/Modified |
|-------|-------|----------------------|
| 1. Shared Utilities | 4 | refs.ts, parsers.ts, validation.ts + tests |
| 2. Type Safety | 5 | radio-group.tsx, tabs.tsx, segmented-control.tsx, stepper.tsx, optional components |
| 3. Backend | 3 | types.ts, radio-group.tsx, tabs.tsx |
| 4. Docs | 3 | README.md, docs/accessibility.md, ark.tsx, kobalte.tsx |
| 5. Playground | 5 | BackendSwitcher.tsx, TypePlayground.tsx, ErrorDemo.tsx, AccessibilityPanel.tsx, App.tsx |
| 6. Final | 2 | package.json, CHANGELOG.md |

**Total: 22 tasks**

---

## Execution Options

**Plan complete and saved to `docs/plans/2026-03-12-production-readiness-design.md`. Two execution options:**

**1. Subagent-Driven (this session)** - I dispatch fresh subagent per task, review between tasks, fast iteration

**2. Parallel Session (separate)** - Open new session with executing-plans, batch execution with checkpoints

**Which approach?**
