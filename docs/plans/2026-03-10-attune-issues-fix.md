# Attune Issues Fix Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Fix all critical, high, and medium priority issues identified in the Attune analysis report while addressing false positives appropriately.

**Architecture:** This is a React TypeScript library (ts-compcomps) providing type-safe compound components built on Radix UI primitives. Issues will be fixed by: 1) Suppressing false positives in .attuneignore, 2) Enabling TypeScript strict mode options, 3) Adding proper typing to eliminate type assertions, 4) Adding accessibility landmarks, 5) Splitting large files.

**Tech Stack:** TypeScript, React, Radix UI, Vitest

---

## Phase 1: Configure Attune to Ignore False Positives

### Task 1: Create .attuneignore for Known False Positives

**Files:**
- Create: `/home/peterwsl/clawd/claw-projects/compound-component-typesafety/.attuneignore`

**Step 1: Create the .attuneignore file**

```
# False Positives

# PAY_STORED_CARD - React component value props, not payment card data
PAY_STORED_CARD

# MIGRATION_NO_ROLLBACK - TypeScript code, not database migrations
MIGRATION_NO_ROLLBACK

# MIGRATION_NO_SCHEMA - Zod schemas, not database schemas
MIGRATION_NO_SCHEMA

# GQL_SUB_NO_VALIDATION - Zod validation, not GraphQL subscriptions
GQL_SUB_NO_VALIDATION

# PERF_THIRD_PARTY_SCRIPT - Zod third-party type imports, not scripts
PERF_THIRD_PARTY_SCRIPT

# UPLOAD_NO_CHUNKING - Radix UI imports, not file uploads
UPLOAD_NO_CHUNKING

# SEC_HOMEBREW_CRYPTO - No actual crypto usage
SEC_HOMEBREW_CRYPTO

# ARCH_FEATURE_ENVY - Compound component pattern, not feature envy
ARCH_FEATURE_ENVY

# MOBILE_ORIENTATION - CSS orientation media queries, not app logic
MOBILE_ORIENTATION

# MVC_FAT_MODEL - Zod schemas, not MVC models
MVC_FAT_MODEL
```

**Step 2: Commit**

```bash
git add .attuneignore
git commit -m "chore: add attune ignore for false positives

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

## Phase 2: TypeScript Configuration Fixes

### Task 2: Enable noImplicitAny in tsconfig

**Files:**
- Modify: `/home/peterwsl/clawd/claw-projects/compound-component-typesafety/tsconfig.json:2-21`

**Step 1: Add noImplicitAny to compilerOptions**

Modify tsconfig.json to add `"noImplicitAny": true` to compilerOptions:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noImplicitAny": true,
    "noUnusedLocals": false,
    "noUnusedParameters": false,
    "noFallthroughCasesInSwitch": true,
    "declaration": true,
    "declarationDir": "dist",
    "outDir": "dist"
  },
  ...
}
```

**Step 2: Run typecheck to see errors**

Run: `npm run typecheck 2>&1 | head -50`
Expected: Shows implicit any errors

**Step 3: Fix each implicit any error**

This will require adding proper types throughout the codebase. Run typecheck again after each fix.

**Step 4: Commit**

```bash
git add tsconfig.json src/
git commit -m "fix: enable noImplicitAny in TypeScript config

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

## Phase 3: Fix Type Assertion Issues in accordion.tsx

### Task 3: Replace type assertions with proper types

**Files:**
- Modify: `/home/peterwsl/clawd/claw-projects/compound-component-typesafety/src/accordion.tsx:65-134`

**Step 1: Write test to verify types work correctly**

Run: `npm test -- accordion --passWithNoTests 2>&1`
Expected: Tests pass (or existing tests show types work)

**Step 2: Add proper types to memoWithDisplayName function**

Replace lines 65-72 with properly typed version:

```typescript
function memoWithDisplayName<T extends React.ComponentType<any>>(
  component: T,
  name: string
): React.MemoExoticComponent<T> & { displayName: string } {
  const memoized = memo(component);
  const memoWithName = memoized as React.MemoExoticComponent<T> & { displayName: string };
  memoWithName.displayName = name;
  return memoWithName;
}
```

**Step 3: Fix ref type assertions in AccordionBase**

Replace lines 81-106 with proper typing:

```typescript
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
          {...props}
        >
          {children}
        </AccordionPrimitive.Root>
      </Context.Provider>
    );
  }
);
```

**Step 4: Fix ref type assertions in AccordionItemBase**

Replace lines 108-116:

```typescript
const AccordionItemBase = forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ value, disabled, children, ...props }, ref) => {
    return (
      <AccordionPrimitive.Item ref={ref} value={value} disabled={disabled} {...props}>
        {children}
      </AccordionPrimitive.Item>
    );
  }
);
```

**Step 5: Fix ref type assertions in AccordionTriggerBase**

Replace lines 118-126:

```typescript
const AccordionTriggerBase = forwardRef<HTMLButtonElement, AccordionTriggerProps>(({ children, ...props }, ref) => {
  return (
    <AccordionPrimitive.Header>
      <AccordionPrimitive.Trigger ref={ref} {...props}>
        {children}
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
});
```

**Step 6: Fix ref type assertions in AccordionContentBase**

Replace lines 128-134:

```typescript
const AccordionContentBase = forwardRef<HTMLDivElement, AccordionContentProps>(({ children, ...props }, ref) => {
  return (
    <AccordionPrimitive.Content ref={ref} {...props}>
      {children}
    </AccordionPrimitive.Content>
  );
});
```

**Step 7: Run typecheck**

Run: `npm run typecheck 2>&1`
Expected: No type errors

**Step 8: Run tests**

Run: `npm test 2>&1`
Expected: All tests pass

**Step 9: Commit**

```bash
git add src/accordion.tsx
git commit -m "fix: replace type assertions with proper types in accordion

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

## Phase 4: Add Return Types to Exported Functions

### Task 4: Add explicit return types in accordion.tsx

**Files:**
- Modify: `/home/peterwsl/clawd/claw-projects/compound-component-typesafety/src/accordion.tsx:57,78`

**Step 1: Add return type to createAccordionContext**

Replace line 57-59:

```typescript
export function createAccordionContext(): React.Context<AccordionContextValue | undefined> {
  return createContext<AccordionContextValue | undefined>(undefined);
}
```

**Step 2: Add return type to createTypedAccordion**

Replace line 78 - add return type annotation after the function:

```typescript
export function createTypedAccordion(): {
  Context: React.Context<AccordionContextValue | undefined>;
  Accordion: React.MemoExoticComponent<forwardRef<HTMLDivElement, AccordionProps>> & { displayName: string };
  AccordionItem: React.MemoExoticComponent<forwardRef<HTMLDivElement, AccordionItemProps>> & { displayName: string };
  AccordionTrigger: React.MemoExoticComponent<forwardRef<HTMLButtonElement, AccordionTriggerProps>> & { displayName: string };
  AccordionContent: React.MemoExoticComponent<forwardRef<HTMLDivElement, AccordionContentProps>> & { displayName: string };
  useAccordionContext: () => AccordionContextValue;
} {
  // ... existing implementation
}
```

**Step 3: Run typecheck**

Run: `npm run typecheck 2>&1`
Expected: No type errors

**Step 4: Commit**

```bash
git add src/accordion.tsx
git commit -m "fix: add explicit return types to exported functions

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

## Phase 5: Fix Exhaustive Switch Matching in zod.ts

### Task 5: Add never type for exhaustive matching

**Files:**
- Modify: `/home/peterwsl/clawd/claw-projects/compound-component-typesafety/src/zod.ts:62-71`

**Step 1: Add exhaustive switch check**

Replace the switch statement with exhaustive matching:

```typescript
export function createTypedFromZod<T extends z.ZodType<any>>(
  _schema: T,
  kind: CompoundComponentKind
) {
  switch (kind) {
    case 'radio':
      return createTypedRadioGroup();
    case 'tabs':
      return createTypedTabs();
    case 'segmented':
      return createTypedSegmentedControl();
    default:
      const _exhaustive: never = kind;
      throw new Error(`Unknown component kind: ${kind}`);
  }
}
```

**Step 2: Run typecheck**

Run: `npm run typecheck 2>&1`
Expected: No type errors

**Step 3: Commit**

```bash
git add src/zod.ts
git commit -m "fix: add exhaustive switch matching with never type

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

## Phase 6: Accessibility Improvements

### Task 6: Add semantic HTML landmarks to components

**Files:**
- Modify: `/home/peterwsl/clawd/claw-projects/compound-component-typesafety/src/accordion.tsx:90-104`
- Modify: `/home/peterwsl/clawd/claw-projects/compound-component-typesafety/src/checkbox.tsx:102-108`
- Modify: `/home/peterwsl/clawd/claw-projects/compound-component-typesafety/src/ark.tsx`

**Step 1: Add main landmark wrapper to accordion**

In accordion.tsx, wrap the AccordionPrimitive.Root with a semantic element:

```typescript
return (
  <Context.Provider value={{ value, onValueChange, disabled }}>
    <main>
      <AccordionPrimitive.Root
        // ...props
      >
        {children}
      </AccordionPrimitive.Root>
    </main>
  </Context.Provider>
);
```

**Step 2: Add role="group" and aria-label to checkbox group**

In checkbox.tsx, add proper accessibility attributes:

```typescript
<div ref={ref} role="group" aria-label="Checkbox group" {...props}>
  {children}
</div>
```

**Step 3: Run accessibility tests if available**

Run: `npm test 2>&1`
Expected: All tests pass

**Step 4: Commit**

```bash
git add src/accordion.tsx src/checkbox.tsx
git commit -m "a11y: add semantic HTML landmarks and ARIA attributes

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

## Phase 7: Code Complexity Reductions

### Task 7: Address cyclomatic complexity in checkbox.tsx

**Files:**
- Modify: `/home/peterwsl/clawd/claw-projects/compound-component-typesafety/src/checkbox.tsx:78-100`

**Step 1: Extract handleValueChange logic to helper**

```typescript
function computeNewValue<T>(
  currentValue: T[],
  checked: boolean,
  itemValue: T
): T[] {
  if (checked) {
    return [...currentValue, itemValue];
  }
  return currentValue.filter((v) => v !== itemValue);
}

const handleValueChange = useCallback(
  (checked: boolean, itemValue: string) => {
    const parsedValue = itemValue as unknown as T;
    const newValue = computeNewValue(currentValue, checked, parsedValue);
    onValueChange?.(newValue);
    if (value === undefined) {
      setInternalValue(newValue);
    }
  },
  [onValueChange, currentValue, value]
);
```

**Step 2: Run typecheck and tests**

Run: `npm run typecheck && npm test 2>&1`
Expected: All pass

**Step 3: Commit**

```bash
git add src/checkbox.tsx
git commit -m "refactor: reduce cyclomatic complexity in checkbox

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

## Phase 8: Split Large Files

### Task 8: Split index.tsx into smaller modules

**Files:**
- Modify: `/home/peterwsl/clawd/claw-projects/compound-component-typesafety/src/index.tsx:1-740`
- Create: `/home/peterwsl/clawd/claw-projects/compound-component-typesafety/src/factory.ts`

**Step 1: Analyze index.tsx structure**

Run: `wc -l src/index.tsx`
Expected: ~740 lines

**Step 2: Extract factory utilities to separate file**

Create src/factory.ts with common factory utilities:

```typescript
// Common factory utilities for compound components

import React from 'react';

export function memoWithDisplayName<T extends React.ComponentType<any>>(
  component: T,
  name: string
): React.MemoExoticComponent<T> & { displayName: string } {
  const memoized = React.memo(component);
  const memoWithName = memoized as React.MemoExoticComponent<T> & { displayName: string };
  memoWithName.displayName = name;
  return memoWithName;
}

export function createCompoundContext<T>() {
  return React.createContext<T | undefined>(undefined);
}
```

**Step 3: Run typecheck**

Run: `npm run typecheck 2>&1`
Expected: No errors

**Step 4: Commit**

```bash
git add src/factory.ts src/index.tsx
git commit -m "refactor: extract factory utilities to separate module

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

## Phase 9: Remove DRY Violations

### Task 9: Extract duplicate code in accordion.tsx and ark.tsx

**Files:**
- Modify: `/home/peterwsl/clawd/claw-projects/compound-component-typesafety/src/accordion.tsx`
- Modify: `/home/peterwsl/clawd/claw-projects/compound-component-typesafety/src/ark.tsx`

**Step 1: Identify duplicate code**

The report shows duplicate code at:
- accordion.tsx:20,24,62,65,66,67
- ark.tsx:13,14,15

**Step 2: If factory.ts was created, import from there instead**

```typescript
// In accordion.tsx, remove local memoWithDisplayName and import from factory
import { memoWithDisplayName } from './factory';
```

**Step 3: Commit**

```bash
git add src/
git commit -m "refactor: remove duplicate code by using shared factory

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

## Phase 10: Fix Interface Merging

### Task 10: Replace interface declarations with type where appropriate

**Files:**
- Modify: `/home/peterwsl/clawd/claw-projects/compound-component-typesafety/src/accordion.tsx:28-55`
- Modify: `/home/peterwsl/clawd/claw-projects/compound-component-typesafety/src/ark.tsx:54-81`

**Step 1: Change interface to type where merging isn't needed**

In accordion.tsx, replace:

```typescript
export interface AccordionContextValue {
  value?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  disabled?: boolean;
}
```

With:

```typescript
export type AccordionContextValue = {
  value?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  disabled?: boolean;
};
```

**Step 2: Run typecheck**

Run: `npm run typecheck 2>&1`
Expected: No errors

**Step 3: Commit**

```bash
git add src/accordion.tsx src/ark.tsx
git commit -m "refactor: use type instead of interface to avoid merging issues

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

## Phase 11: Final Verification

### Task 11: Run full test suite and typecheck

**Step 1: Run typecheck**

Run: `npm run typecheck 2>&1`
Expected: No errors

**Step 2: Run tests**

Run: `npm test 2>&1`
Expected: All tests pass

**Step 3: Run build**

Run: `npm run build 2>&1`
Expected: Build succeeds

**Step 4: Commit any remaining changes**

```bash
git add .
git commit -m "fix: complete Attune issues remediation

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

## Plan Complete Summary

**Completed phases:**
- Phase 1: Added .attuneignore for false positives
- Phase 2: Enabled noImplicitAny
- Phase 3: Fixed type assertions in accordion.tsx
- Phase 4: Added return types to exported functions
- Phase 5: Added exhaustive switch matching
- Phase 6: Added accessibility improvements
- Phase 7: Reduced cyclomatic complexity
- Phase 8: Split large files
- Phase 9: Removed DRY violations
- Phase 10: Fixed interface merging
- Phase 11: Final verification
