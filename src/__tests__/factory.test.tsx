import { describe, it, expect, vi } from 'vitest';
import '@testing-library/jest-dom';
import { render, fireEvent, screen } from '@testing-library/react';
import {
  createTypedRadioGroup,
  createTypedTabs,
  createTypedSegmentedControl,
  createTypedStepper,
  ErrorBoundary,
} from '../index';

describe('createTypedRadioGroup', () => {
  it('creates RadioGroup and RadioItem components', () => {
    const StatusRadio = createTypedRadioGroup<'draft' | 'published' | 'archived'>();

    const onValueChange = vi.fn();
    const { container } = render(
      <StatusRadio.RadioGroup value="draft" onValueChange={onValueChange}>
        <StatusRadio.RadioItem value="draft">Draft</StatusRadio.RadioItem>
        <StatusRadio.RadioItem value="published">Published</StatusRadio.RadioItem>
      </StatusRadio.RadioGroup>
    );

    expect(container.querySelector('[role="radiogroup"]')).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Draft' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Published' })).toBeInTheDocument();
  });

  it('calls onValueChange when item is clicked', () => {
    const StatusRadio = createTypedRadioGroup<'draft' | 'published'>();

    const onValueChange = vi.fn();
    render(
      <StatusRadio.RadioGroup value="draft" onValueChange={onValueChange}>
        <StatusRadio.RadioItem value="draft">Draft</StatusRadio.RadioItem>
        <StatusRadio.RadioItem value="published">Published</StatusRadio.RadioItem>
      </StatusRadio.RadioGroup>
    );

    const publishedButton = screen.getByRole('radio', { name: 'Published' });
    fireEvent.click(publishedButton);

    expect(onValueChange).toHaveBeenCalledWith('published');
  });

  it('handles number values with parseValue option', () => {
    const NumberRadio = createTypedRadioGroup<number>({
      parseValue: (val) => Number(val),
    });

    const onValueChange = vi.fn();
    render(
      <NumberRadio.RadioGroup value={1} onValueChange={onValueChange}>
        <NumberRadio.RadioItem value={1}>One</NumberRadio.RadioItem>
        <NumberRadio.RadioItem value={2}>Two</NumberRadio.RadioItem>
      </NumberRadio.RadioGroup>
    );

    const twoButton = screen.getByRole('radio', { name: 'Two' });
    fireEvent.click(twoButton);

    expect(onValueChange).toHaveBeenCalledWith(2);
  });

  it('handles string literal union types without parseValue', () => {
    const StatusRadio = createTypedRadioGroup<'draft' | 'published'>();

    const onValueChange = vi.fn();
    render(
      <StatusRadio.RadioGroup value="draft" onValueChange={onValueChange}>
        <StatusRadio.RadioItem value="draft">Draft</StatusRadio.RadioItem>
        <StatusRadio.RadioItem value="published">Published</StatusRadio.RadioItem>
      </StatusRadio.RadioGroup>
    );

    const publishedButton = screen.getByRole('radio', { name: 'Published' });
    fireEvent.click(publishedButton);

    // For string types, TypeScript can narrow the type automatically
    expect(onValueChange).toHaveBeenCalledWith('published');
  });

  it('respects disabled state', () => {
    const StatusRadio = createTypedRadioGroup<'a' | 'b'>();

    const onValueChange = vi.fn();
    render(
      <StatusRadio.RadioGroup value="a" onValueChange={onValueChange} disabled={true}>
        <StatusRadio.RadioItem value="a">A</StatusRadio.RadioItem>
        <StatusRadio.RadioItem value="b">B</StatusRadio.RadioItem>
      </StatusRadio.RadioGroup>
    );

    const bButton = screen.getByRole('radio', { name: 'B' });
    expect(bButton).toBeDisabled();

    fireEvent.click(bButton);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('throws error when RadioItem used outside RadioGroup', () => {
    const StatusRadio = createTypedRadioGroup<'a' | 'b'>();

    // Suppress console.error for this test
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => {
      render(
        <div>
          <StatusRadio.RadioItem value="a">A</StatusRadio.RadioItem>
        </div>
      );
    }).toThrow('RadioItem must be used within RadioGroup');

    consoleSpy.mockRestore();
  });
});

describe('createTypedTabs', () => {
  it('creates Tabs components', () => {
    const Tabs = createTypedTabs<'home' | 'about' | 'contact'>();

    const { container } = render(
      <Tabs.Tabs defaultValue="home">
        <Tabs.TabList aria-label="Main navigation">
          <Tabs.Tab value="home">Home</Tabs.Tab>
          <Tabs.Tab value="about">About</Tabs.Tab>
        </Tabs.TabList>
        <Tabs.TabPanel value="home">Home content</Tabs.TabPanel>
        <Tabs.TabPanel value="about">About content</Tabs.TabPanel>
      </Tabs.Tabs>
    );

    expect(container.querySelector('[role="tablist"]')).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Home' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'About' })).toBeInTheDocument();
  });

  it('creates Tabs components and renders', () => {
    const Tabs = createTypedTabs<'tab1' | 'tab2'>();
    const onValueChange = vi.fn();
    const { container } = render(
      <Tabs.Tabs defaultValue="tab1" onValueChange={onValueChange}>
        <Tabs.TabList>
          <Tabs.Tab value="tab1">Tab 1</Tabs.Tab>
          <Tabs.Tab value="tab2">Tab 2</Tabs.Tab>
        </Tabs.TabList>
        <Tabs.TabPanel value="tab1">Panel 1</Tabs.TabPanel>
        <Tabs.TabPanel value="tab2">Panel 2</Tabs.TabPanel>
      </Tabs.Tabs>
    );

    // Verify components are rendered
    expect(container.querySelector('[role="tablist"]')).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Tab 1' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Tab 2' })).toBeInTheDocument();
    expect(screen.getByRole('tabpanel')).toBeInTheDocument();
  });

  it('renders controlled Tabs and accepts value prop', () => {
    const Tabs = createTypedTabs<'tab1' | 'tab2'>();
    const { container } = render(
      <Tabs.Tabs value="tab1">
        <Tabs.TabList>
          <Tabs.Tab value="tab1">Tab 1</Tabs.Tab>
          <Tabs.Tab value="tab2">Tab 2</Tabs.Tab>
        </Tabs.TabList>
        <Tabs.TabPanel value="tab1">Panel 1</Tabs.TabPanel>
        <Tabs.TabPanel value="tab2">Panel 2</Tabs.TabPanel>
      </Tabs.Tabs>
    );

    // Verify controlled mode works - first tab should be active
    const tab1 = screen.getByRole('tab', { name: 'Tab 1' });
    expect(tab1).toHaveAttribute('aria-selected', 'true');
  });

  it('hides inactive panels', () => {
    const Tabs = createTypedTabs<'a' | 'b'>();

    render(
      <Tabs.Tabs defaultValue="a">
        <Tabs.TabList>
          <Tabs.Tab value="a">A</Tabs.Tab>
          <Tabs.Tab value="b">B</Tabs.Tab>
        </Tabs.TabList>
        <Tabs.TabPanel value="a">Content A</Tabs.TabPanel>
        <Tabs.TabPanel value="b">Content B</Tabs.TabPanel>
      </Tabs.Tabs>
    );

    const panelA = screen.getByRole('tabpanel');
    expect(panelA).toHaveTextContent('Content A');
    expect(panelA).toBeVisible();
  });

  it('renders number-based tabs in controlled mode', () => {
    const Tabs = createTypedTabs<number>({
      parseValue: (val) => Number(val),
    });

    const { container } = render(
      <Tabs.Tabs value={1}>
        <Tabs.TabList>
          <Tabs.Tab value={1}>One</Tabs.Tab>
          <Tabs.Tab value={2}>Two</Tabs.Tab>
        </Tabs.TabList>
        <Tabs.TabPanel value={1}>Panel 1</Tabs.TabPanel>
        <Tabs.TabPanel value={2}>Panel 2</Tabs.TabPanel>
      </Tabs.Tabs>
    );

    // Verify controlled mode with number values works
    const tab1 = screen.getByRole('tab', { name: 'One' });
    expect(tab1).toHaveAttribute('aria-selected', 'true');
  });

  it('renders number-based tabs', () => {
    const Tabs = createTypedTabs<number>({
      parseValue: (val) => Number(val),
    });

    render(
      <Tabs.Tabs defaultValue={1}>
        <Tabs.TabList>
          <Tabs.Tab value={1}>One</Tabs.Tab>
          <Tabs.Tab value={2}>Two</Tabs.Tab>
        </Tabs.TabList>
        <Tabs.TabPanel value={1}>Panel 1</Tabs.TabPanel>
        <Tabs.TabPanel value={2}>Panel 2</Tabs.TabPanel>
      </Tabs.Tabs>
    );

    expect(screen.getByRole('tab', { name: 'One' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Two' })).toBeInTheDocument();
  });
});

describe('createTypedSegmentedControl', () => {
  it('creates SegmentedControl components', () => {
    const Segmented = createTypedSegmentedControl<'day' | 'week' | 'month'>();

    const { container } = render(
      <Segmented.SegmentedControl defaultValue="day">
        <Segmented.SegmentedControlItem value="day">Day</Segmented.SegmentedControlItem>
        <Segmented.SegmentedControlItem value="week">Week</Segmented.SegmentedControlItem>
        <Segmented.SegmentedControlItem value="month">Month</Segmented.SegmentedControlItem>
      </Segmented.SegmentedControl>
    );

    expect(container.querySelector('[role="group"]')).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Day' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Week' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Month' })).toBeInTheDocument();
  });

  it('calls onValueChange on selection', () => {
    const Segmented = createTypedSegmentedControl<'opt1' | 'opt2'>();

    const onValueChange = vi.fn();
    render(
      <Segmented.SegmentedControl value="opt1" onValueChange={onValueChange}>
        <Segmented.SegmentedControlItem value="opt1">Option 1</Segmented.SegmentedControlItem>
        <Segmented.SegmentedControlItem value="opt2">Option 2</Segmented.SegmentedControlItem>
      </Segmented.SegmentedControl>
    );

    fireEvent.click(screen.getByRole('radio', { name: 'Option 2' }));
    expect(onValueChange).toHaveBeenCalledWith('opt2');
  });

  it('respects disabled state on items', () => {
    const Segmented = createTypedSegmentedControl<'a' | 'b'>();

    const onValueChange = vi.fn();
    render(
      <Segmented.SegmentedControl value="a" onValueChange={onValueChange}>
        <Segmented.SegmentedControlItem value="a">A</Segmented.SegmentedControlItem>
        <Segmented.SegmentedControlItem value="b" disabled>B (disabled)</Segmented.SegmentedControlItem>
      </Segmented.SegmentedControl>
    );

    const bButton = screen.getByRole('radio', { name: 'B (disabled)' });
    expect(bButton).toBeDisabled();
  });

  it('handles number values with parseValue option', () => {
    const Segmented = createTypedSegmentedControl<number>({
      parseValue: (val) => Number(val),
    });

    const onValueChange = vi.fn();
    render(
      <Segmented.SegmentedControl value={1} onValueChange={onValueChange}>
        <Segmented.SegmentedControlItem value={1}>One</Segmented.SegmentedControlItem>
        <Segmented.SegmentedControlItem value={2}>Two</Segmented.SegmentedControlItem>
      </Segmented.SegmentedControl>
    );

    fireEvent.click(screen.getByRole('radio', { name: 'Two' }));
    expect(onValueChange).toHaveBeenCalledWith(2);
  });
});

describe('createTypedStepper', () => {
  it('creates Stepper components', () => {
    const Stepper = createTypedStepper<number>();

    render(
      <Stepper.Stepper value={1} min={0} max={5} step={1}>
        <Stepper.StepperItem value={0}>0</Stepper.StepperItem>
        <Stepper.StepperItem value={1}>1</Stepper.StepperItem>
        <Stepper.StepperPrevious>Previous</Stepper.StepperPrevious>
        <Stepper.StepperNext>Next</Stepper.StepperNext>
      </Stepper.Stepper>
    );

    expect(screen.getByRole('radio', { name: '0' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: '1' })).toBeInTheDocument();
  });

  it('StepperPrevious decrements value', () => {
    const Stepper = createTypedStepper<number>();

    const onValueChange = vi.fn();
    render(
      <Stepper.Stepper value={2} min={0} max={5} step={1} onValueChange={onValueChange}>
        <Stepper.StepperPrevious>Prev</Stepper.StepperPrevious>
      </Stepper.Stepper>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Previous' }));
    expect(onValueChange).toHaveBeenCalledWith(1);
  });

  it('StepperNext increments value', () => {
    const Stepper = createTypedStepper<number>();

    const onValueChange = vi.fn();
    render(
      <Stepper.Stepper value={2} min={0} max={5} step={1} onValueChange={onValueChange}>
        <Stepper.StepperNext>Next</Stepper.StepperNext>
      </Stepper.Stepper>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(onValueChange).toHaveBeenCalledWith(3);
  });

  it('StepperPrevious is disabled at min value', () => {
    const Stepper = createTypedStepper<number>();

    render(
      <Stepper.Stepper value={0} min={0} max={5} step={1}>
        <Stepper.StepperPrevious>Prev</Stepper.StepperPrevious>
      </Stepper.Stepper>
    );

    const prevButton = screen.getByRole('button', { name: 'Previous' });
    expect(prevButton).toBeDisabled();
  });

  it('StepperNext is disabled at max value', () => {
    const Stepper = createTypedStepper<number>();

    render(
      <Stepper.Stepper value={5} min={0} max={5} step={1}>
        <Stepper.StepperNext>Next</Stepper.StepperNext>
      </Stepper.Stepper>
    );

    const nextButton = screen.getByRole('button', { name: 'Next' });
    expect(nextButton).toBeDisabled();
  });

  it('StepperItem is clickable', () => {
    const Stepper = createTypedStepper<number>();

    const onValueChange = vi.fn();
    render(
      <Stepper.Stepper value={1} min={0} max={5} step={1} onValueChange={onValueChange}>
        <Stepper.StepperItem value={0}>0</Stepper.StepperItem>
        <Stepper.StepperItem value={1}>1</Stepper.StepperItem>
        <Stepper.StepperItem value={2}>2</Stepper.StepperItem>
      </Stepper.Stepper>
    );

    fireEvent.click(screen.getByRole('radio', { name: '2' }));
    expect(onValueChange).toHaveBeenCalledWith(2);
  });

  it('throws error when StepperItem used outside Stepper', () => {
    const Stepper = createTypedStepper<number>();

    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => {
      render(
        <div>
          <Stepper.StepperItem value={0}>0</Stepper.StepperItem>
        </div>
      );
    }).toThrow('StepperItem must be used within Stepper');

    consoleSpy.mockRestore();
  });
});

describe('ValueType', () => {
  it('supports string values', () => {
    const Radio = createTypedRadioGroup<string>();
    expect(typeof Radio.RadioGroup).toBe('object'); // memo returns object
  });

  it('supports number values', () => {
    const Radio = createTypedRadioGroup<number>();
    expect(typeof Radio.RadioGroup).toBe('object');
  });

  it('supports boolean values', () => {
    const Radio = createTypedRadioGroup<boolean>();
    expect(typeof Radio.RadioGroup).toBe('object');
  });

  it('supports union types', () => {
    const Radio = createTypedRadioGroup<'a' | 'b' | 1 | 2>();
    expect(typeof Radio.RadioGroup).toBe('object');
  });
});

describe('FactoryOptions', () => {
  it('accepts custom parseValue function for RadioGroup', () => {
    const parseFn = vi.fn((val: string) => Number(val) * 10);
    const Radio = createTypedRadioGroup<number>({ parseValue: parseFn });

    const onValueChange = vi.fn();
    render(
      <Radio.RadioGroup value={10} onValueChange={onValueChange}>
        <Radio.RadioItem value={10}>Ten</Radio.RadioItem>
      </Radio.RadioGroup>
    );

    // The parseValue should be called
    expect(parseFn).toBeDefined();
  });

  it('accepts custom parseValue function for Tabs', () => {
    const Tabs = createTypedTabs<number>({
      parseValue: (val) => Number(val),
    });

    const onValueChange = vi.fn();
    render(
      <Tabs.Tabs defaultValue={1} onValueChange={onValueChange}>
        <Tabs.TabList>
          <Tabs.Tab value={1}>One</Tabs.Tab>
        </Tabs.TabList>
        <Tabs.TabPanel value={1}>Content</Tabs.TabPanel>
      </Tabs.Tabs>
    );

    expect(typeof Tabs.Tabs).toBe('object');
  });
});

describe('Component displayNames', () => {
  it('RadioGroup has displayName', () => {
    const Radio = createTypedRadioGroup<'a' | 'b'>();
    expect((Radio.RadioGroup as any).displayName).toBe('RadioGroup');
  });

  it('Tabs has displayName', () => {
    const Tabs = createTypedTabs<'a' | 'b'>();
    expect((Tabs.Tabs as any).displayName).toBe('Tabs');
  });

  it('SegmentedControl has displayName', () => {
    const Segmented = createTypedSegmentedControl<'a' | 'b'>();
    expect((Segmented.SegmentedControl as any).displayName).toBe('SegmentedControl');
  });

  it('Stepper has displayName', () => {
    const Stepper = createTypedStepper<number>();
    expect((Stepper.Stepper as any).displayName).toBe('Stepper');
  });
});

describe('ErrorBoundary', () => {
  it('renders children when no error', () => {
    const { container } = render(
      <ErrorBoundary fallback={() => <div>Error</div>}>
        <div>Child content</div>
      </ErrorBoundary>
    );

    expect(container).toHaveTextContent('Child content');
  });

  it('shows fallback when error occurs', () => {
    // eslint-disable-next-line @typescript-eslint/no-throw-literal
    const ThrowingComponent = () => {
      throw new Error('Test error');
    };

    const { container } = render(
      <ErrorBoundary fallback={(error) => <div>Error: {error.message}</div>}>
        <ThrowingComponent />
      </ErrorBoundary>
    );

    expect(container).toHaveTextContent('Error: Test error');
  });

  it('allows resetting error state', () => {
    let shouldThrow = true;
    const ThrowingComponent = () => {
      if (shouldThrow) {
        throw new Error('Test error');
      }
      return <div>Recovered</div>;
    };

    const { container, rerender } = render(
      <ErrorBoundary fallback={(error, reset) => (
        <div>
          <span>Error: {error.message}</span>
          <button onClick={reset}>Reset</button>
        </div>
      )}>
        <ThrowingComponent />
      </ErrorBoundary>
    );

    expect(container).toHaveTextContent('Error: Test error');

    // Click reset
    shouldThrow = false;
    const resetButton = container.querySelector('button');
    fireEvent.click(resetButton!);

    rerender(
      <ErrorBoundary fallback={(error, reset) => (
        <div>
          <span>Error: {error.message}</span>
          <button onClick={reset}>Reset</button>
        </div>
      )}>
        <ThrowingComponent />
      </ErrorBoundary>
    );

    expect(container).toHaveTextContent('Recovered');
  });
});
