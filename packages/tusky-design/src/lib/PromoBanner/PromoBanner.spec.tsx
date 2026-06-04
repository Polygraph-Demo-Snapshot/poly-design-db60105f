import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { PromoBanner } from './PromoBanner';

describe('PromoBanner', () => {
  it('renders the message text', () => {
    render(<PromoBanner message="Free shipping on all orders over $50!" />);
    expect(
      screen.getByText('Free shipping on all orders over $50!')
    ).toBeInTheDocument();
  });

  it('has the correct data-testid attribute', () => {
    render(<PromoBanner message="Test message" />);
    expect(screen.getByTestId('promo-banner')).toBeInTheDocument();
  });
});
