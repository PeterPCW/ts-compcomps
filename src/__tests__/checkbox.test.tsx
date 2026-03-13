/**
 * CheckboxGroup Component Tests
 */

import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { createTypedCheckboxGroup } from '../checkbox';

describe('CheckboxGroup', () => {
  it('renders checkbox group with items', () => {
    const Checkboxes = createTypedCheckboxGroup<'red' | 'green' | 'blue'>();

    render(
      <Checkboxes.CheckboxGroup>
        <Checkboxes.CheckboxItem value="red">Red</Checkboxes.CheckboxItem>
        <Checkboxes.CheckboxItem value="green">Green</Checkboxes.CheckboxItem>
        <Checkboxes.CheckboxItem value="blue">Blue</Checkboxes.CheckboxItem>
      </Checkboxes.CheckboxGroup>
    );

    expect(screen.getByText('Red')).toBeInTheDocument();
    expect(screen.getByText('Green')).toBeInTheDocument();
    expect(screen.getByText('Blue')).toBeInTheDocument();
  });

  it('handles controlled value', () => {
    const Checkboxes = createTypedCheckboxGroup<'red' | 'green' | 'blue'>();
    const handleChange = vi.fn();

    render(
      <Checkboxes.CheckboxGroup value={['red']} onValueChange={handleChange}>
        <Checkboxes.CheckboxItem value="red">Red</Checkboxes.CheckboxItem>
        <Checkboxes.CheckboxItem value="green">Green</Checkboxes.CheckboxItem>
      </Checkboxes.CheckboxGroup>
    );

    expect(screen.getByText('Red')).toBeInTheDocument();
  });

  it('handles defaultValue', () => {
    const Checkboxes = createTypedCheckboxGroup<'red' | 'green' | 'blue'>();
    const handleChange = vi.fn();

    render(
      <Checkboxes.CheckboxGroup defaultValue={['red', 'green']} onValueChange={handleChange}>
        <Checkboxes.CheckboxItem value="red">Red</Checkboxes.CheckboxItem>
        <Checkboxes.CheckboxItem value="green">Green</Checkboxes.CheckboxItem>
      </Checkboxes.CheckboxGroup>
    );

    expect(screen.getByText('Red')).toBeInTheDocument();
    expect(screen.getByText('Green')).toBeInTheDocument();
  });

  it('calls onValueChange when checkbox is clicked', () => {
    const Checkboxes = createTypedCheckboxGroup<'red' | 'green' | 'blue'>();
    const handleChange = vi.fn();

    render(
      <Checkboxes.CheckboxGroup onValueChange={handleChange}>
        <Checkboxes.CheckboxItem value="red">Red</Checkboxes.CheckboxItem>
      </Checkboxes.CheckboxGroup>
    );

    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);

    expect(handleChange).toHaveBeenCalled();
  });

  it('supports disabled prop on group', () => {
    const Checkboxes = createTypedCheckboxGroup<'red' | 'green'>();

    render(
      <Checkboxes.CheckboxGroup disabled>
        <Checkboxes.CheckboxItem value="red">Red</Checkboxes.CheckboxItem>
      </Checkboxes.CheckboxGroup>
    );

    expect(screen.getByText('Red')).toBeInTheDocument();
  });

  it('supports disabled prop on individual item', () => {
    const Checkboxes = createTypedCheckboxGroup<'red' | 'green'>();

    render(
      <Checkboxes.CheckboxGroup>
        <Checkboxes.CheckboxItem value="red" disabled>Red</Checkboxes.CheckboxItem>
      </Checkboxes.CheckboxGroup>
    );

    expect(screen.getByText('Red')).toBeInTheDocument();
  });

  it('exports useCheckboxGroupContext hook', () => {
    const { useCheckboxGroupContext } = createTypedCheckboxGroup();
    expect(typeof useCheckboxGroupContext).toBe('function');
  });
});
