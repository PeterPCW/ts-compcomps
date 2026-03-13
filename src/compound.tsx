/**
 * Generic Compound Component Factory
 *
 * A utility for creating type-safe compound components.
 * Provides compile-time type safety for parent/child component relationships.
 *
 * @example
 * ```tsx
 * import { createCompoundComponent } from 'ts-compcomps';
 *
 * // Define your context value type
 * interface MenuContextValue {
 *   activeIndex: number;
 *   onItemClick: (index: number) => void;
 * }
 *
 * // Create the factory
 * const Menu = createCompoundComponent<MenuContextValue>({
 *   Root: 'div',
 *   Child: 'button',
 * });
 *
 * // Use with full type safety
 * <Menu.Root>
 *   <Menu.ContextProvider value={{ activeIndex: 0, onItemClick: () => {} }}>
 *     <Menu.Child>Item 1</Menu.Child>
 *     <Menu.Child>Item 2</Menu.Child>
 *   </Menu.ContextProvider>
 * </Menu.Root>
 * ```
 */

import React, { createContext, useContext, ComponentProps, ElementType, ReactNode, ForwardRefExoticComponent, RefAttributes } from 'react';

// ============================================================================
// Types
// ============================================================================

export interface CompoundComponentConfig<
  TRoot extends ElementType,
  TChild extends ElementType
> {
  Root: TRoot;
  Child: TChild;
}

export interface CompoundComponentResult<
  TContext,
  TRoot extends ElementType,
  TChild extends ElementType
> {
  Root: ForwardRefExoticComponent<ComponentProps<TRoot> & RefAttributes<any>> & { Child: ForwardRefExoticComponent<ComponentProps<TChild> & RefAttributes<any>> };
  Child: ForwardRefExoticComponent<ComponentProps<TChild> & RefAttributes<any>>;
  ContextProvider: React.Provider<TContext>;
  useContext: () => TContext;
}

export interface CompoundComponentOptions {
  name?: string;
}

// ============================================================================
// Factory
// ============================================================================

/**
 * Creates a type-safe compound component factory.
 *
 * @template TContext - The context value type
 * @template TRoot - The root element type
 * @template TChild - The child element type
 * @param config - Component configuration with Root and Child components
 * @param options - Optional configuration (e.g., displayName)
 * @returns Object with Root, Child, ContextProvider, and useContext
 */
export function createCompoundComponent<
  TContext,
  TRoot extends ElementType = 'div',
  TChild extends ElementType = 'button'
>(
  config: CompoundComponentConfig<TRoot, TChild>,
  options: CompoundComponentOptions = {}
): CompoundComponentResult<TContext, TRoot, TChild> {
  const { Root: RootElement, Child: ChildElement } = config;
  const { name = 'CompoundComponent' } = options;

  // Create context
  const Context = createContext<TContext | undefined>(undefined);

  // Root component wraps children
  const Root = (({ children, ...props }: ComponentProps<TRoot> & { children?: ReactNode }, ref: React.Ref<any>) => {
    return React.createElement(RootElement, { ...props, ref }, children);
  }) as ForwardRefExoticComponent<ComponentProps<TRoot> & RefAttributes<any>> & { Child: ForwardRefExoticComponent<ComponentProps<TChild> & RefAttributes<any>> };

  // Child component
  const Child = (({ children, ...props }: ComponentProps<TChild> & { children?: ReactNode }, ref: React.Ref<any>) => {
    return React.createElement(ChildElement, { ...props, ref }, children);
  }) as ForwardRefExoticComponent<ComponentProps<TChild> & RefAttributes<any>>;

  Child.displayName = `${name}.Child`;

  // Attach Child to Root using Object.defineProperty to avoid string coercion issues
  Object.defineProperty(Root, 'Child', {
    value: Child,
    writable: true,
    configurable: true,
  });
  Root.displayName = `${name}.Root`;

  // Context provider - cast to correct type
  const ContextProvider = Context.Provider as React.Provider<TContext>;

  // Hook for accessing context
  const useCompoundContext = (): TContext => {
    const context = useContext(Context);
    if (context === undefined) {
      throw new Error(
        `${name} child component must be used within ${name} Root.`
      );
    }
    return context;
  };

  return {
    Root,
    Child,
    ContextProvider,
    useContext: useCompoundContext,
  };
}

// ============================================================================
// Re-export helpers for more advanced usage
// ============================================================================

export type { ReactNode, ElementType, ComponentProps };
