/**
 * Zod Integration for ts-compcomps
 *
 * Auto-generate type-safe compound components from Zod schemas.
 *
 * @example
 * ```tsx
 * import { createTypedFromZod } from 'ts-compcomps/zod';
 * import { z } from 'zod';
 *
 * const statusSchema = z.enum(['draft', 'published', 'archived']);
 * const StatusRadio = createTypedFromZod(statusSchema, 'radio');
 *
 * <StatusRadio.RadioGroup value={status} onValueChange={setStatus}>
 *   <StatusRadio.RadioItem value="draft">Draft</StatusRadio.RadioItem>
 * </StatusRadio.RadioGroup>
 * ```
 */

import type { z } from 'zod';
import { createTypedRadioGroup, createTypedTabs, createTypedSegmentedControl } from '../index';

// ============================================================================
// Types
// ============================================================================

export type ZodInfer<T> = T extends z.ZodType<infer Output> ? Output : never;

export type CompoundComponentKind = 'radio' | 'tabs' | 'segmented';

// ============================================================================
// Factory
// ============================================================================

/**
 * Creates a type-safe compound component from a Zod schema.
 *
 * @template T - The Zod schema type
 * @param schema - A Zod enum or union schema
 * @param kind - The type of component to create
 * @returns A typed compound component factory
 */
export function createTypedFromZod<T extends z.ZodType<any>>(
  schema: T,
  kind: 'radio'
): ReturnType<typeof createTypedRadioGroup<ZodInfer<T>>>;

export function createTypedFromZod<T extends z.ZodType<any>>(
  schema: T,
  kind: 'tabs'
): ReturnType<typeof createTypedTabs<ZodInfer<T>>>;

export function createTypedFromZod<T extends z.ZodType<any>>(
  schema: T,
  kind: 'segmented'
): ReturnType<typeof createTypedSegmentedControl<ZodInfer<T>>>;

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
    default: {
      const _exhaustive: never = kind;
      throw new Error(`Unknown component kind: ${_exhaustive}`);
    }
  }
}

// Re-export for convenience
export { createTypedRadioGroup, createTypedTabs, createTypedSegmentedControl };
