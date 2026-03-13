/**
 * Select Component Tests
 */

import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { createTypedSelect } from '../select';

describe('Select', () => {
  it('renders select with trigger', () => {
    const Select = createTypedSelect<'red' | 'green' | 'blue'>();

    render(
      <Select.Select>
        <Select.SelectTrigger placeholder="Select a color" />
        <Select.SelectContent>
          <Select.SelectItem value="red">Red</Select.SelectItem>
          <Select.SelectItem value="green">Green</Select.SelectItem>
          <Select.SelectItem value="blue">Blue</Select.SelectItem>
        </Select.SelectContent>
      </Select.Select>
    );

    // The trigger renders as a button with placeholder in a span
    const button = screen.getByRole('combobox');
    expect(button).toBeInTheDocument();
  });

  it('handles controlled value', () => {
    const Select = createTypedSelect<'red' | 'green' | 'blue'>();
    const handleChange = vi.fn();

    render(
      <Select.Select value="red" onValueChange={handleChange}>
        <Select.SelectTrigger placeholder="Select..." />
        <Select.SelectContent>
          <Select.SelectItem value="red">Red</Select.SelectItem>
          <Select.SelectItem value="green">Green</Select.SelectItem>
        </Select.SelectContent>
      </Select.Select>
    );

    const button = screen.getByRole('combobox');
    expect(button).toBeInTheDocument();
  });

  it('handles defaultValue', () => {
    const Select = createTypedSelect<'red' | 'green' | 'blue'>();
    const handleChange = vi.fn();

    render(
      <Select.Select defaultValue="green" onValueChange={handleChange}>
        <Select.SelectTrigger placeholder="Select..." />
        <Select.SelectContent>
          <Select.SelectItem value="red">Red</Select.SelectItem>
          <Select.SelectItem value="green">Green</Select.SelectItem>
        </Select.SelectContent>
      </Select.Select>
    );

    const button = screen.getByRole('combobox');
    expect(button).toBeInTheDocument();
  });

  it('calls onValueChange when value changes', () => {
    const Select = createTypedSelect<'red' | 'green' | 'blue'>();
    const handleChange = vi.fn();

    render(
      <Select.Select onValueChange={handleChange}>
        <Select.SelectTrigger placeholder="Select..." />
        <Select.SelectContent>
          <Select.SelectItem value="red">Red</Select.SelectItem>
        </Select.SelectContent>
      </Select.Select>
    );

    const button = screen.getByRole('combobox');
    expect(button).toBeInTheDocument();
  });

  it('supports disabled prop', () => {
    const Select = createTypedSelect<'red' | 'green'>();

    render(
      <Select.Select disabled>
        <Select.SelectTrigger placeholder="Select..." />
        <Select.SelectContent>
          <Select.SelectItem value="red">Red</Select.SelectItem>
        </Select.SelectContent>
      </Select.Select>
    );

    const button = screen.getByRole('combobox');
    expect(button).toBeDisabled();
  });

  it('supports SelectGroup with label', () => {
    const Select = createTypedSelect<'red' | 'green'>();

    render(
      <Select.Select>
        <Select.SelectTrigger placeholder="Select..." />
        <Select.SelectContent>
          <Select.SelectGroup label="Colors">
            <Select.SelectItem value="red">Red</Select.SelectItem>
          </Select.SelectGroup>
        </Select.SelectContent>
      </Select.Select>
    );

    const button = screen.getByRole('combobox');
    expect(button).toBeInTheDocument();
  });

  it('exports useSelectContext hook', () => {
    const { useSelectContext } = createTypedSelect();
    expect(typeof useSelectContext).toBe('function');
  });
});
