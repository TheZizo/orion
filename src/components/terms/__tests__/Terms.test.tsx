import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import TermsPage from '@/app/terms/page';

describe('Terms and Conditions page', () => {
  it('renders the short version, 12 interactive sections, EU funding anchor, and zero em dashes', () => {
    const { container } = render(<TermsPage />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /The rules of our youth exchanges/i,
      })
    ).toBeInTheDocument();

    // 6 quick summary cards
    expect(screen.getByText('Free to join')).toBeInTheDocument();
    expect(screen.getByText('Travel is paid back afterwards')).toBeInTheDocument();
    expect(screen.getByText('Two insurance documents')).toBeInTheDocument();
    expect(screen.getByText('Simple, shared rooms')).toBeInTheDocument();
    expect(screen.getByText('No alcohol or drugs')).toBeInTheDocument();
    expect(screen.getByText('Photos and feedback')).toBeInTheDocument();

    // Section 09 accordion starts collapsed, opens when clicked
    const travelToggle = screen.getByRole('button', {
      name: /09\s+Travel reimbursement/i,
    });
    expect(travelToggle).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(travelToggle);
    expect(travelToggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText(/ViaMichelin/i)).toBeInTheDocument();
    expect(screen.getByText(/InforEuro/i)).toBeInTheDocument();

    // Expand all 12 sections
    fireEvent.click(
      screen.getByRole('button', { name: /Expand all 12 sections/i })
    );
    expect(
      screen.getByText(/Breaking the code of conduct\./i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Regulation \(EU\) 2016\/679/i)).toBeInTheDocument();

    // EU funding anchor & disclaimer
    const euSection = container.querySelector('#eu-funding');
    expect(euSection).toBeInTheDocument();
    expect(
      screen.getByText(/European Education and Culture Executive Agency \(EACEA\)/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: /Co-funded by the European Union/i })
    ).toBeInTheDocument();

    // Zero em dashes in page copy
    expect(container.textContent).not.toContain('—');
  });
});
