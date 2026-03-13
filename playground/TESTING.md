# Playground Testing Strategy

This document outlines how to test the playground application.

## Automated Tests

### 1. TypeScript Compilation
The playground should compile without type errors:
```bash
cd playground && npx tsc --noEmit
```

### 2. Build Test
The playground should build successfully:
```bash
cd playground && npm run build
```

### 3. Integration Smoke Tests
Basic rendering tests can verify components don't crash:

```tsx
// playground/__tests__/smoke.test.tsx
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from '../src/App';

describe('Playground smoke tests', () => {
  it('renders without crashing', () => {
    render(<App />);
    expect(screen.getByText('Type-Safe Compound Components')).toBeInTheDocument();
  });

  it('shows all demo navigation items', () => {
    render(<App />);
    expect(screen.getByText('RadioGroup')).toBeInTheDocument();
    expect(screen.getByText('Type Safety')).toBeInTheDocument();
    expect(screen.getByText('Error Handling')).toBeInTheDocument();
    expect(screen.getByText('Accessibility')).toBeInTheDocument();
  });
});
```

## Manual Testing Checklist

### Type Safety Demos
- [ ] Open playground in IDE (VS Code)
- [ ] Navigate to Type Safety tab
- [ ] Verify TypeScript errors appear for invalid values:
  ```tsx
  // This should show TypeScript error:
  <StatusRadio.RadioItem value="invalid" />
  ```

### Error Demo
- [ ] Navigate to Error Handling tab
- [ ] Click "Trigger Error" button
- [ ] Verify ErrorBoundary catches and displays error
- [ ] Click "Reset Error Boundary" to verify recovery

### Accessibility Panel
- [ ] Navigate to Accessibility tab
- [ ] Click each component button (RadioGroup, Tabs, etc.)
- [ ] Verify ARIA table displays correctly
- [ ] Inspect live RadioGroup with browser DevTools
- [ ] Verify `role="radiogroup"` is applied

### Backend Switching (Future)
- [ ] Dropdown shows Radix/Ark/Kobalte options
- [ ] Selecting different backend re-renders component

## Running Tests

```bash
# Automated
cd playground && npm run build

# Manual - open in browser
cd playground && npm run dev
```

## What We Don't Test (And Why)

| Area | Reason |
|------|--------|
| Visual styling | CSS testing is brittle, manually verify |
| Type errors in browser | TypeScript catches these at compile time |
| Screen reader output | Requires manual accessibility testing |
| Cross-browser rendering | Use browserstack or manual testing |
