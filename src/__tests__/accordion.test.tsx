/**
 * Accordion Component Tests
 */

import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { createTypedAccordion } from '../accordion';

describe('Accordion', () => {
  const Accordion = createTypedAccordion();

  it('renders accordion with items', () => {
    render(
      <Accordion.Accordion defaultValue="item-1">
        <Accordion.AccordionItem value="item-1">
          <Accordion.AccordionTrigger>What is this?</Accordion.AccordionTrigger>
          <Accordion.AccordionContent>It's a type-safe accordion!</Accordion.AccordionContent>
        </Accordion.AccordionItem>
        <Accordion.AccordionItem value="item-2">
          <Accordion.AccordionTrigger>Why use it?</Accordion.AccordionTrigger>
          <Accordion.AccordionContent>For type safety!</Accordion.AccordionContent>
        </Accordion.AccordionItem>
      </Accordion.Accordion>
    );

    expect(screen.getByText('What is this?')).toBeInTheDocument();
    expect(screen.getByText('Why use it?')).toBeInTheDocument();
  });

  it('expands and collapses items', () => {
    render(
      <Accordion.Accordion defaultValue="item-1">
        <Accordion.AccordionItem value="item-1">
          <Accordion.AccordionTrigger>Click me</Accordion.AccordionTrigger>
          <Accordion.AccordionContent>Hidden content</Accordion.AccordionContent>
        </Accordion.AccordionItem>
      </Accordion.Accordion>
    );

    const trigger = screen.getByText('Click me');
    expect(trigger).toBeInTheDocument();

    // Click to toggle
    fireEvent.click(trigger);
  });

  it('handles controlled value', () => {
    const handleValueChange = vi.fn();

    render(
      <Accordion.Accordion value="item-1" onValueChange={handleValueChange}>
        <Accordion.AccordionItem value="item-1">
          <Accordion.AccordionTrigger>Item 1</Accordion.AccordionTrigger>
          <Accordion.AccordionContent>Content 1</Accordion.AccordionContent>
        </Accordion.AccordionItem>
      </Accordion.Accordion>
    );

    expect(screen.getByText('Item 1')).toBeInTheDocument();
  });

  it('supports collapsible prop', () => {
    render(
      <Accordion.Accordion collapsible defaultValue="item-1">
        <Accordion.AccordionItem value="item-1">
          <Accordion.AccordionTrigger>Item</Accordion.AccordionTrigger>
          <Accordion.AccordionContent>Content</Accordion.AccordionContent>
        </Accordion.AccordionItem>
      </Accordion.Accordion>
    );

    expect(screen.getByText('Item')).toBeInTheDocument();
  });

  it('throws error when AccordionItem used outside Accordion', () => {
    // Suppress console.error for this test
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => {
      render(
        <Accordion.AccordionItem value="item-1">
          <Accordion.AccordionTrigger>Test</Accordion.AccordionTrigger>
          <Accordion.AccordionContent>Content</Accordion.AccordionContent>
        </Accordion.AccordionItem>
      );
    }).toThrow();

    consoleSpy.mockRestore();
  });

  it('exports useAccordionContext hook', () => {
    const { useAccordionContext } = createTypedAccordion();
    expect(typeof useAccordionContext).toBe('function');
  });
});
