import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Footer } from '@/components/layout/Footer';

describe('Footer component', () => {
  it('renders compact footer without grant/project number or text EU disclaimer, and links the EU logo to /terms#eu-funding', () => {
    const { container } = render(<Footer />);

    // Brand and core links
    expect(screen.getByRole('link', { name: /Orion Homepage/i })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: /Terms & Conditions/i })).toHaveAttribute(
      'href',
      '/terms'
    );
    expect(screen.getByRole('link', { name: /Privacy & Data Protection/i })).toHaveAttribute(
      'href',
      '/privacy'
    );

    // Co-funded by EU emblem links to /terms#eu-funding
    const euLink = screen.getByRole('link', {
      name: /Co-funded by the European Union/i,
    });
    expect(euLink).toHaveAttribute('href', '/terms#eu-funding');
    const euImg = screen.getByRole('img', { name: /Co-funded by the European Union/i });
    expect(euImg).toBeInTheDocument();

    // No project/grant number or long EU disclaimer paragraph in footer
    expect(container.textContent).not.toContain('2026-1-HU01-KA152-YOU-000399636');
    expect(container.textContent).not.toContain('European Education and Culture Executive Agency');
  });
});
