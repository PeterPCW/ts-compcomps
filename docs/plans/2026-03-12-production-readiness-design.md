# ts-compcomps Production Readiness Design

**Date**: 2026-03-12
**Status**: Approved
**Version**: 0.9.0

## Overview

This design addresses production readiness improvements for ts-compcomps, a TypeScript library providing type-safe compound components. The goal is to elevate all architectural dimensions to 8/10 while maintaining backward compatibility.

## Goals

1. Fix critical type safety issues (`as any` casts)
2. Add backend abstraction (Radix/Ark/Kobalte)
3. Improve error resilience with dev-mode validation
4. Enhance documentation (imports, accessibility, API)
5. Improve playground with backend switching and demos

---

## 1. Type Safety Implementation

### 1.1 Generic Ref Forwarding

**Current Problem**: 20+ `as any` casts throughout components undermine type safety promise.

**Solution**: Replace with properly typed refs using utility types.

```tsx
// src/utils/refs.ts (new file)

import React from 'react';

// Map Radix primitives to their element types
export type ElementRefMap = {
  RadioGroup: HTMLDivElement;
  RadioItem: HTMLButtonElement;
  RadioIndicator: HTMLSpanElement;
  Tabs: HTMLDivElement;
  TabList: HTMLDivElement;
  Tab: HTMLButtonElement;
  TabPanel: HTMLDivElement;
  SegmentedControl: HTMLDivElement;
  SegmentedControlItem: HTMLButtonElement;
  Stepper: HTMLDivElement;
  StepperItem: HTMLButtonElement;
  StepperPrevious: HTMLButtonElement;
  StepperNext: HTMLButtonElement;
  // Optional components
  Accordion: HTMLDivElement;
  AccordionItem: HTMLDivElement;
  AccordionTrigger: HTMLButtonElement;
  AccordionContent: HTMLDivElement;
  Checkbox: HTMLButtonElement;
  CheckboxGroup: HTMLDivElement;
  Select: HTMLButtonElement;
  SelectContent: HTMLDivElement;
  SelectItem: HTMLDivElement;
};

// Type-safe ref getter
export type GetRef<T extends keyof ElementRefMap> = React.Ref<ElementRefMap[T]>;
```

**Implementation**: Replace each `ref as any` with proper type:
```tsx
// Before
ref={ref as any}

// After
ref={ref as React.Ref<HTMLButtonElement>}
```

### 1.2 Shared Type Parser

**Current Problem**: `createTypeParser` duplicated in 4 component files.

**Solution**: Extract to shared utility.

```tsx
// src/utils/parsers.ts (new file)

import type { ValueType } from '../components/types';

export function createTypeParser<T extends ValueType>(
  parseValue?: (value: string) => T
): (value: string) => T {
  if (parseValue) return parseValue;
  return (value: string) => value as unknown as T;
}

export function createTypeSerializer<T extends ValueType>(
  serializeValue?: (value: T) => string
): (value: T) => string {
  if (serializeValue) return serializeValue;
  return (value: T) => String(value);
}
```

---

## 2. Backend Abstraction

### 2.1 Factory Parameter Pattern

**Current Problem**: Tightly coupled to Radix UI; Ark/Kobalte require separate imports with wrong doc examples.

**Solution**: Add `backend` option to each factory.

```tsx
// src/components/radio-group.tsx

import * as RadioGroupRadix from '@radix-ui/react-radio-group';
import * as RadioGroupArk from '@ark-ui/react/radio-group';
// import * as RadioGroupKobalte from '@kobalte/core'; // when available

export type Backend = 'radix' | 'ark' | 'kobalte';

export interface RadioGroupFactoryOptions<T extends ValueType> extends FactoryOptions<T> {
  backend?: Backend;
}

export function createTypedRadioGroup<T extends ValueType>(
  options: RadioGroupFactoryOptions<T> = {}
) {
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

// Internal creators for each backend
function createRadixRadioGroup<T extends ValueType>(options: RadioGroupFactoryOptions<T>) {
  // Current implementation
}

function createArkRadioGroup<T extends ValueType>(options: RadioGroupFactoryOptions<T>) {
  // Ark UI implementation
}

function createKobalteRadioGroup<T extends ValueType>(options: RadioGroupFactoryOptions<T>) {
  // Kobalte implementation
}
```

**Note**: Ark and Kobalte implementations already exist in `ark.tsx` and `kobalte.tsx`. This refactoring consolidates them into the factory.

### 2.2 Shared Backend Factory

For components that share similar patterns (RadioGroup, Tabs), create a shared factory:

```tsx
// src/factories/create-typed-component.ts (new file)

import type { Backend } from './types';

export interface ComponentFactoryOptions<T> {
  backend?: Backend;
  parseValue?: (value: string) => T;
  serializeValue?: (value: T) => string;
}

export function createTypedComponent<T, TBackend extends Backend>(
  config: {
    radix: ComponentImplementaton;
    ark: ComponentImplementaton;
    kobalte: ComponentImplementaton;
  },
  options: ComponentFactoryOptions<T>
) {
  const { backend = 'radix' } = options;
  return config[backend](options);
}
```

---

## 3. Error Resilience

### 3.1 Dev-Mode Validation

Add warnings for common misuse patterns:

```tsx
// src/utils/validation.ts (new file)

import type { ValueType } from '../components/types';

interface ValidationOptions<T extends ValueType> {
  value?: T;
  defaultValue?: T;
  allowedValues?: T[];
  componentName: string;
  propName?: string;
}

export function validateValue<T extends ValueType>(
  options: ValidationOptions<T>
): void {
  if (process.env.NODE_ENV !== 'production') {
    const { value, allowedValues, componentName, propName = 'value' } = options;

    // Warn if value not in allowedValues
    if (value !== undefined && allowedValues && !allowedValues.includes(value)) {
      console.warn(
        `[${componentName}] ${propName} "${value}" is not in allowed values. ` +
        `Allowed: ${allowedValues.join(', ')}`
      );
    }

    // Warn about controlled/uncontrolled conflict
    if (options.defaultValue !== undefined && value !== undefined) {
      console.warn(
        `[${componentName}] Both "value" and "defaultValue" provided. ` +
        `"defaultValue" will be ignored. Use either controlled or uncontrolled, not both.`
      );
    }
  }
}
```

**Usage in components**:
```tsx
const RadioGroupBase = forwardRef<HTMLDivElement, RadioGroupProps<T>>(
  ({ value, onValueChange, defaultValue, children, ...props }, ref) => {
    validateValue({
      value,
      defaultValue,
      componentName: 'RadioGroup',
      allowedValues: /* derived from children */,
    });

    // ... rest of implementation
  }
);
```

### 3.2 Context Error Improvements

Ensure all context errors are clear and actionable:

```tsx
// Current (good)
throw new Error('RadioItem must be used within RadioGroup.');

// Could add more context
throw new Error(
  `RadioItem must be used within RadioGroup. ` +
  `Did you forget to wrap your RadioItems in RadioGroup?`
);
```

---

## 4. Documentation Updates

### 4.1 README.md Fixes

**Fix import path errors in examples**:

```tsx
// In ark.tsx and kobalte.tsx docstrings:
// BEFORE:
import { createTypedRadioGroupArk } from 'compound-component-typesafety/ark';

// AFTER:
import { createTypedRadioGroupArk } from 'ts-compcomps/ark';
```

**Add keyboard navigation section**:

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

### ARIA Attributes

Radix automatically applies:
- `role`: The appropriate ARIA role (radio, tab, etc.)
- `aria-checked`: For radio/checkbox items
- `aria-selected`: For tabs
- `aria-expanded`: For accordion/trigger
- `aria-controls`: Links trigger to content
```

### 4.2 New Documentation Files

**docs/accessibility.md**:
- What Radix provides
- How to enhance
- Testing accessibility

**docs/api-reference.md**:
- Full prop tables
- Type signatures
- Examples

---

## 5. Playground Enhancements

### 5.1 Backend Switcher

Add dropdown to switch between backends:

```tsx
// playground/src/components/BackendSwitcher.tsx

import { useState } from 'react';
import type { Backend } from 'ts-compcomps';

export function BackendSwitcher({ onChange }: { onChange: (backend: Backend) => void }) {
  const [backend, setBackend] = useState<Backend>('radix');

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value as Backend;
    setBackend(value);
    onChange(value);
  };

  return (
    <select value={backend} onChange={handleChange}>
      <option value="radix">Radix UI</option>
      <option value="ark">Ark UI</option>
      <option value="kobalte">Kobalte</option>
    </select>
  );
}
```

### 5.2 Type Playground

Show TypeScript errors ts-compcomps catches:

```tsx
// playground/src/components/TypePlayground.tsx

// Demonstrate what TypeScript catches:
type Status = 'draft' | 'published' | 'archived';
const StatusRadio = createTypedRadioGroup<Status>();

// This would error at compile time:
// <StatusRadio.RadioItem value="invalid" /> // Type '"invalid"' is not assignable

// Show equivalent without ts-compcomps (would only fail at runtime)
```

### 5.3 Error Visualization

Demo runtime errors:

```tsx
// playground/src/components/ErrorDemo.tsx

// This throws at runtime:
function WithoutProvider() {
  // Would error: "RadioItem must be used within RadioGroup"
  return <StatusRadio.RadioItem value="draft" />;
}

// ErrorBoundary catches it:
<ErrorBoundary fallback={(error) => <div>Error: {error.message}</div>}>
  <WithoutProvider />
</ErrorBoundary>
```

### 5.4 Accessibility Audit Panel

```tsx
// playground/src/components/AccessibilityPanel.tsx

// Use accessibility-developer-tools or similar
// Display computed ARIA attributes for selected element
```

---

## 6. Backward Compatibility

All changes maintain backward compatibility:

1. **Type safety**: New types are additive, no breaking changes
2. **Backend**: Default remains `'radix'`, existing code works unchanged
3. **Validation**: Only warns in dev mode, no runtime errors added
4. **Documentation**: Existing docs remain valid, new sections added

---

## 7. Testing Strategy

### 7.1 Type Safety Tests
- Ensure TypeScript catches invalid values at compile time
- Add compile-time tests using `expectType` patterns

### 7.2 Backend Tests
- Test each backend option produces correct components
- Verify same API across backends

### 7.3 Validation Tests
- Test dev-mode warnings are triggered correctly
- Verify no warnings in production builds

### 7.4 Integration Tests
- All existing tests continue to pass
- New playground demos work correctly

---

## 8. File Changes Summary

### New Files
- `src/utils/refs.ts` — Ref type utilities
- `src/utils/parsers.ts` — Type parser/serializer
- `src/utils/validation.ts` — Dev-mode validation
- `docs/accessibility.md` — Accessibility guide
- `docs/api-reference.md` — API reference
- `playground/src/components/BackendSwitcher.tsx`
- `playground/src/components/TypePlayground.tsx`
- `playground/src/components/ErrorDemo.tsx`
- `playground/src/components/AccessibilityPanel.tsx`

### Modified Files
- `src/components/radio-group.tsx` — Ref types, backend param, validation
- `src/components/tabs.tsx` — Ref types, backend param, validation
- `src/components/segmented-control.tsx` — Ref types, validation
- `src/components/stepper.tsx` — Ref types, validation
- `src/components/accordion.tsx` — Ref types, validation
- `src/components/checkbox.tsx` — Ref types, validation
- `src/components/select.tsx` — Ref types, validation
- `src/utils.ts` — Export new utilities
- `src/ark.tsx` — Fix docstring imports
- `src/kobalte.tsx` — Fix docstring imports
- `README.md` — Fix imports, add accessibility section
- `playground/src/App.tsx` — Integrate new demos

---

## 9. Success Criteria

- [ ] All `as any` casts eliminated
- [ ] Backend parameter works for RadioGroup and Tabs
- [ ] Dev-mode validation warnings work correctly
- [ ] All existing tests pass
- [ ] README imports fixed
- [ ] Accessibility section added to docs
- [ ] Playground shows backend switcher
- [ ] Playground demonstrates type safety
- [ ] Playground shows error handling
- [ ] Playground shows accessibility panel
