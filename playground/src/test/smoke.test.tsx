import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from '../App';

describe('Playground smoke tests', () => {
  it('renders without crashing', () => {
    render(<App />);
    expect(screen.getByText('Type-Safe Compound Components')).toBeInTheDocument();
  });

  it('shows all demo navigation items', () => {
    render(<App />);
    expect(screen.getByText('RadioGroup')).toBeInTheDocument();
    expect(screen.getByText('Tabs')).toBeInTheDocument();
    expect(screen.getByText('Segmented')).toBeInTheDocument();
    expect(screen.getByText('Stepper')).toBeInTheDocument();
    expect(screen.getByText('Type Safety')).toBeInTheDocument();
    expect(screen.getByText('Error Handling')).toBeInTheDocument();
    expect(screen.getByText('Accessibility')).toBeInTheDocument();
  });

  it('shows live examples section', () => {
    render(<App />);
    expect(screen.getByText('Live Examples (Try changing types!)')).toBeInTheDocument();
    expect(screen.getByText('Status RadioGroup')).toBeInTheDocument();
    expect(screen.getByText('Settings Tabs')).toBeInTheDocument();
  });
});
