/**
 * ts-compcomps - Type-Safe Compound Components
 *
 * A generic factory library for creating type-safe compound components.
 * Supports Radix UI primitives.
 *
 * @remarks
 * This library is compatible with React Server Components (RSC).
 * The 'use client' directive below ensures RSC compatibility.
 *
 * @example
 * ```tsx
 * import { createTypedRadioGroup } from 'ts-compcomps';
 *
 * type Status = 'draft' | 'published' | 'archived';
 * const StatusRadio = createTypedRadioGroup<Status>();
 *
 * <StatusRadio.RadioGroup value={status} onValueChange={setStatus}>
 *   <StatusRadio.RadioItem value="draft">Draft</StatusRadio.RadioItem>
 * </StatusRadio.RadioGroup>
 * ```
 */

'use client';

// Re-export everything from components
export * from './components/radio-group';
export * from './components/tabs';
export * from './components/segmented-control';
export * from './components/stepper';
export * from './components/types';
export { ErrorBoundary } from './components/error-boundary';

// Re-export compound component factory
export {
  createCompoundComponent,
  type CompoundComponentConfig,
  type CompoundComponentResult,
  type CompoundComponentOptions,
} from './compound';
