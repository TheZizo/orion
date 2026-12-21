import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import TermsPage from '@/app/terms/page';

const ALLOWED_INTERNAL_ROUTES = new Set([
  '/',
  '/terms',
  '/privacy',
  '/projects',
  '/partners',
  '/contact',
  '/open-calls/the-financial-blueprint/infopack',
]);

describe('Terms and Conditions page', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders a single h1 and valid heading hierarchy without skipped levels', () => {
    const { container } = render(<TermsPage />);

    const h1Headings = screen.getAllByRole('heading', { level: 1 });
    expect(h1Headings).toHaveLength(1);
    expect(h1Headings[0]).toHaveTextContent(/Terms and conditions/i);

    const headings = Array.from(container.querySelectorAll('h1, h2, h3, h4, h5, h6'));
    expect(headings.length).toBeGreaterThan(10);

    let prevLevel = 0;
    for (const heading of headings) {
      const level = Number(heading.tagName.slice(1));
      if (prevLevel > 0) {
        expect(level).toBeLessThanOrEqual(prevLevel + 1);
      }
      prevLevel = level;
    }
  });

  it('renders all 5 at-a-glance rows with valid anchor targets', () => {
    const { container } = render(<TermsPage />);

    const atAGlance = container.querySelector('#at-a-glance');
    expect(atAGlance).toBeInTheDocument();

    const rows = atAGlance?.querySelectorAll('ol > li') ?? [];
    expect(rows).toHaveLength(5);

    const links = Array.from(
      atAGlance?.querySelectorAll<HTMLAnchorElement>('a[href^="#"]') ?? []
    );
    expect(links).toHaveLength(5);

    for (const link of links) {
      const targetId = link.getAttribute('href')?.slice(1) ?? '';
      expect(targetId.length).toBeGreaterThan(0);
      const targetEl = container.querySelector(`#${CSS.escape(targetId)}`);
      expect(targetEl).toBeInTheDocument();
    }
  });

  it('renders all 11 policy sections open with complete factual coverage', () => {
    const { container } = render(<TermsPage />);

    const articleSections = Array.from(
      container.querySelectorAll<HTMLElement>('article > section[id]')
    );
    expect(articleSections).toHaveLength(11);

    for (const section of articleSections) {
      expect(section).toHaveAttribute('tabindex', '-1');
    }

    // Polished titles for sections 07 and 08
    expect(
      screen.getByRole('heading', { level: 2, name: /07\s*Travel reimbursement/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /08\s*Accommodation and meals/i })
    ).toBeInTheDocument();

    const text = container.textContent ?? '';

    // 01 & 02: Youth exchanges (13 to 30) & training courses (16+, no upper age limit)
    expect(text).toMatch(/13 to 30/i);
    expect(text).toMatch(/16/);
    expect(text).toMatch(/no upper age limit/i);

    // 05: Funding and personal expenses
    expect(text).toMatch(/no participation fee/i);
    expect(text).toMatch(/double funding/i);

    // 07: Plane cabin bag, FlixBus, carpooling, payout rules
    expect(text).toMatch(/one additional cabin bag/i);
    expect(text).toMatch(/same transaction/i);
    expect(text).toMatch(/checked-in luggage/i);
    expect(text).toMatch(/meals bought on board/i);
    expect(text).toMatch(/FlixBus/i);
    expect(text).toMatch(/backpack/i);
    expect(text).toMatch(/larger travel bag/i);
    expect(text).toMatch(/3 participants/i);
    expect(text).toMatch(/7 L \/ 100 km/i);
    expect(text).toMatch(/Google Maps/i);
    expect(text).toMatch(/official website/i);
    expect(text).toMatch(/petrol station/i);
    expect(text).toMatch(/mixed receipts.*refused/i);
    expect(text).toMatch(/final day of the activity/i);
    expect(text).toMatch(/euro/i);
    expect(text).toMatch(/single consolidated payment per country/i);
    expect(text).toMatch(/20 to 30 people/i);

    // 08: Accommodation & meals
    expect(text).toMatch(/3 to 6 people/i);
    expect(text).toMatch(/23:00/);
    expect(text).toMatch(/06:00/);
    expect(text).toMatch(/Three meals a day/i);

    // 09: Belongings & under-18 consent
    expect(text).toMatch(/phones/i);
    expect(text).toMatch(/headphones/i);
    expect(text).toMatch(/laptops/i);
    expect(text).toMatch(/tablets/i);
    expect(text).toMatch(/glasses/i);
    expect(text).toMatch(/sunglasses/i);
    expect(text).toMatch(/cameras/i);
    expect(text).toMatch(/younger than 18|under 18/i);
    expect(text).toMatch(/parent or legal guardian/i);
    expect(text).toMatch(/consent/i);

    // 10: Conduct
    expect(text).toMatch(/Alcohol/i);
    expect(text).toMatch(/drugs/i);
    expect(text).toMatch(/mood-altering/i);
    expect(text).toMatch(/outdoor/i);
    expect(text).toMatch(/warning/i);
    expect(text).toMatch(/own return journey|own expense/i);

    // 11: After the activity & media consent
    expect(text).toMatch(/European Commission/i);
    expect(text).toMatch(/participant report/i);
    expect(text).toMatch(/twice/i);
    expect(text).toMatch(/blur your face/i);
    expect(text).toMatch(/withdraw/i);
    expect(text).toMatch(/Regulation \(EU\) 2016\/679/i);
  });

  it('renders desktop TOC nav with 11 valid section links and handles click navigation', () => {
    const { container } = render(<TermsPage />);

    const tocNav = screen.getByRole('navigation', { name: 'On this page' });
    expect(tocNav).toBeInTheDocument();

    const tocLinks = Array.from(
      tocNav.querySelectorAll<HTMLAnchorElement>('ol a[href^="#"]')
    );
    expect(tocLinks).toHaveLength(11);

    for (const link of tocLinks) {
      const targetId = link.getAttribute('href')?.slice(1) ?? '';
      const targetEl = container.querySelector(`section#${CSS.escape(targetId)}`);
      expect(targetEl).toBeInTheDocument();
      expect(targetEl).toHaveAttribute('tabindex', '-1');
    }

    expect(tocLinks[0]).toHaveAttribute('aria-current', 'location');

    // Mobile details closes, URL hash updates, and aria-current="location" moves on click
    const details = container.querySelector('details');
    expect(details).toBeInTheDocument();
    if (details) {
      details.open = true;
    }

    const replaceStateSpy = vi.spyOn(window.history, 'replaceState');
    const mobileLinks = details
      ? Array.from(details.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'))
      : [];
    expect(mobileLinks).toHaveLength(11);

    fireEvent.click(mobileLinks[6]);
    expect(replaceStateSpy).toHaveBeenCalledWith(
      null,
      '',
      mobileLinks[6].getAttribute('href')
    );
    expect(details?.open).toBe(false);
    expect(tocLinks[0]).not.toHaveAttribute('aria-current');
    expect(tocLinks[6]).toHaveAttribute('aria-current', 'location');
    expect(tocLinks[6]).toHaveClass('target-current');
    expect(mobileLinks[6]).toHaveAttribute('aria-current', 'location');
  });

  it('uses only valid Orion routes, contains EU funding band, and avoids AI typography tells', () => {
    const { container } = render(<TermsPage />);

    // Link audit
    const allLinks = Array.from(container.querySelectorAll<HTMLAnchorElement>('a[href]'));
    for (const link of allLinks) {
      const href = link.getAttribute('href') ?? '';
      expect(href.toLowerCase()).not.toContain('cloudfive.eu');

      if (href.startsWith('#')) {
        const targetId = href.slice(1);
        expect(container.querySelector(`#${CSS.escape(targetId)}`)).toBeInTheDocument();
      } else if (href.startsWith('mailto:')) {
        expect(href).toBe('mailto:zeid@orionyouth.eu');
      } else {
        expect(ALLOWED_INTERNAL_ROUTES.has(href)).toBe(true);
      }
    }

    // EU funding anchor & disclaimer
    const euSection = container.querySelector('#eu-funding');
    expect(euSection).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: /Co-funded by the European Union/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /Funded by the European Union\. Views and opinions expressed are however those of the author\(s\) only and do not necessarily reflect those of the European Union or the European Education and Culture Executive Agency \(EACEA\)\. Neither the European Union nor the granting authority can be held responsible for them\./i
      )
    ).toBeInTheDocument();

    // Zero em dashes and zero middle dots
    expect(container.textContent).not.toContain('—');
    expect(container.textContent).not.toContain('·');
  });
});
