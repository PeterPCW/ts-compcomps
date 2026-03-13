/**
 * Generic Compound Component Factory Tests
 */

import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { createCompoundComponent } from '../compound';

describe('createCompoundComponent', () => {
  it('creates a root component with child attached', () => {
    const { Root, Child } = createCompoundComponent<{ value: string }>({
      Root: 'div',
      Child: 'button',
    });

    expect(Root).toBeDefined();
    expect(Child).toBeDefined();
    expect(Root.Child).toBe(Child);
  });

  it('provides context to children', () => {
    interface MenuContext {
      activeIndex: number;
      onItemSelect: (index: number) => void;
    }

    const Menu = createCompoundComponent<MenuContext>({
      Root: 'div',
      Child: 'button',
    });

    const handleSelect = vi.fn();

    render(
      <Menu.Root>
        <Menu.ContextProvider value={{ activeIndex: 0, onItemSelect: handleSelect }}>
          <Menu.Child data-testid="item">Item 1</Menu.Child>
        </Menu.ContextProvider>
      </Menu.Root>
    );

    expect(screen.getByTestId('item')).toBeInTheDocument();
  });

  it('throws error when useContext called outside provider', () => {
    const { Root, useContext, Child } = createCompoundComponent<{ value: string }>({
      Root: 'div',
      Child: 'button',
    });

    // Create a component that uses the context
    function TestComponent() {
      expect(() => useContext()).toThrow();
      return null;
    }

    render(
      <Root>
        <TestComponent />
      </Root>
    );
  });

  it('works with custom element types', () => {
    const { Root, Child } = createCompoundComponent<{ value: string }>({
      Root: 'section',
      Child: 'span',
    });

    expect(Root).toBeDefined();
    expect(Child).toBeDefined();
  });

  it('supports displayName', () => {
    const { Root, Child } = createCompoundComponent<{ value: string }>({
      Root: 'div',
      Child: 'button',
    }, { name: 'MyComponent' });

    expect(Root.displayName).toBe('MyComponent.Root');
    expect(Child.displayName).toBe('MyComponent.Child');
  });
});
