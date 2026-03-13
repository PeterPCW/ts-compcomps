# Accessibility Guide

## Overview

ts-compcomps provides accessible components by leveraging Radix UI primitives. This guide explains what's provided and how to enhance accessibility.

## What Radix Provides

### Built-in Accessibility

- Full WAI-ARIA compliance
- Keyboard navigation
- Focus management
- Screen reader announcements
- RTL support

### Component-Specific Features

#### RadioGroup

- Role: `radiogroup`
- Keyboard: Arrow keys navigate, Enter/Space selects
- Focus: Auto-focuses selected item
- Screen reader: Announces selection changes

#### Tabs

- Role: `tablist`, `tab`, `tabpanel`
- Keyboard: Arrow keys navigate, Enter/Space activates
- Focus: Tabs focusable, panels not in tab order
- Screen reader: Announces tab changes

#### SegmentedControl (ToggleGroup)

- Role: `group`, `radio`
- Keyboard: Arrow keys navigate
- Screen reader: Announces selection

#### Accordion

- Role: `region`, `button`
- Keyboard: Enter/Space toggles
- Screen reader: Announces expanded state

#### Select

- Role: `listbox`, `option`
- Keyboard: Full combobox navigation
- Focus: Trap focus in popup
- Screen reader: Announces options

## Enhancing Accessibility

### Adding Labels

```tsx
<RadioGroup.RadioGroup aria-label="Payment method">
  <RadioGroup.RadioItem value="card">Credit Card</RadioGroup.RadioItem>
</RadioGroup.RadioGroup>
```

### Custom Focus Indicators

```tsx
<RadioGroup.RadioItem
  value="option"
  className="focus:ring-2 focus:ring-blue-500 focus:outline-none"
>
  Option Label
</RadioGroup.RadioItem>
```

### Error States

```tsx
<RadioGroup.RadioGroup
  value={value}
  onValueChange={setValue}
  aria-invalid={hasError}
  aria-describedby={hasError ? 'error-message' : undefined}
>
  <RadioGroup.RadioItem value="option">Option</RadioGroup.RadioItem>
</RadioGroup.RadioGroup>
{hasError && <div id="error-message">Please select an option</div>}
```

### Disabled States

All components support the `disabled` prop:

```tsx
<RadioGroup.RadioItem value="option" disabled>
  Unavailable Option
</RadioGroup.RadioItem>
```

## Testing Accessibility

### Automated Testing

Use `jest-axe` for automated a11y tests:

```tsx
import { axe, toHaveNoViolations } from 'jest-axe';

expect.extend(toHaveNoViolations);

it('should have no accessibility violations', async () => {
  const { container } = render(<MyComponent />);
  const results = await axe(container);
  expect(results).toHaveNoViolations();
});
```

### Manual Testing Checklist

1. **Keyboard Navigation**
   - Can you navigate to all interactive elements using Tab?
   - Can you activate all elements using Enter/Space?
   - Do arrow keys work as expected in menus/groups?

2. **Screen Reader**
   - Are all interactive elements announced?
   - Are state changes (selected, expanded) announced?
   - Is the purpose of each element clear?

3. **Visual**
   - Is focus visible on all interactive elements?
   - Do disabled states have sufficient contrast?
   - Are error states clear?

4. **High Contrast**
   - Test with OS high contrast mode
   - Verify all states remain distinguishable

## Resources

- [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [Radix UI Accessibility](https://www.radix-ui.com/docs/primitives/overview/accessibility)
- [A11y Project Checklist](https://www.a11yproject.com/checklist/)
