import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { CopyInfopackLinkButton } from '../CopyInfopackLinkButton';
import { EligibilitySelfCheck } from '../EligibilitySelfCheck';
import { CountryTravelSelector } from '../CountryTravelSelector';
import { BlueprintCurriculumExplorer } from '../BlueprintCurriculumExplorer';
import { EurobarometerChart } from '../EurobarometerChart';
import { ExchangeMomentsDeck } from '../ExchangeMomentsDeck';
import { ProgrammeFlightPlan } from '../ProgrammeFlightPlan';
import { VenuePhotoShowcase } from '../VenuePhotoShowcase';
import { VENUE_PHOTO_SLOTS } from '@/lib/financialBlueprintInfopack';
import FinancialBlueprintInfopackPage from '@/app/open-calls/the-financial-blueprint/infopack/page';

describe('Infopack components & page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('CopyInfopackLinkButton', () => {
    it('copies the current URL to clipboard and shows confirmation state', async () => {
      const writeText = vi.fn().mockResolvedValue(undefined);
      Object.assign(navigator, {
        clipboard: { writeText },
      });

      render(<CopyInfopackLinkButton label="Copy infopack link" />);

      const button = screen.getByRole('button', { name: /Copy infopack link/i });
      fireEvent.click(button);

      await waitFor(() => {
        expect(writeText).toHaveBeenCalledWith(window.location.href);
        expect(screen.getByText(/Link copied/i)).toBeInTheDocument();
      });
    });
  });

  describe('EligibilitySelfCheck', () => {
    const sampleCriteria = [
      {
        id: 'age',
        label: 'Aged 18 to 26',
        shortLabel: 'Age 18 to 26',
        missingHeadline: 'Age limit is 18 to 26 for this cohort',
        missingGuidance: 'Only young people aged 18 to 26 can join.',
        canSolveBeforeTravel: false,
      },
      {
        id: 'insurance',
        label: 'Holding valid travel or health insurance',
        shortLabel: 'Insurance (EHIC)',
        missingHeadline: 'You do not need insurance in hand today to apply',
        missingGuidance: 'You can get a free EHIC before March 2027.',
        canSolveBeforeTravel: true,
      },
    ];

    it('dynamically explains whichever item is still unchecked and unlocks Apply when all are ticked', () => {
      render(
        <EligibilitySelfCheck
          criteria={sampleCriteria}
          applyUrl="https://coyotenetwork.eu/projects/financial-blueprint/apply"
        />
      );

      expect(screen.getByText('0 / 2 confirmed')).toBeInTheDocument();
      expect(screen.getByText(/Not sure if you fit/i)).toBeInTheDocument();

      // Tick only Age -> bottom box should specifically explain Insurance / EHIC
      fireEvent.click(screen.getByLabelText('Aged 18 to 26'));
      expect(screen.getByText('1 / 2 confirmed')).toBeInTheDocument();
      expect(
        screen.getByText(/You do not need insurance in hand today to apply/i)
      ).toBeInTheDocument();
      expect(
        screen.getByRole('link', { name: /You can still apply/i })
      ).toBeInTheDocument();

      // Tick Insurance too -> eligible!
      fireEvent.click(
        screen.getByLabelText('Holding valid travel or health insurance')
      );
      expect(screen.getByText('2 / 2 confirmed')).toBeInTheDocument();
      expect(screen.getByText(/You’re eligible to apply/i)).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /Apply now/i })).toHaveAttribute(
        'href',
        'https://coyotenetwork.eu/projects/financial-blueprint/apply'
      );

      // Untick Age -> bottom box switches to Age limit guidance (no "You can still apply" CTA)
      fireEvent.click(screen.getByLabelText('Aged 18 to 26'));
      expect(
        screen.getByText(/Age limit is 18 to 26 for this cohort/i)
      ).toBeInTheDocument();
      expect(screen.queryByRole('link', { name: /You can still apply/i })).toBeNull();
    });
  });

  describe('BlueprintCurriculumExplorer', () => {
    it('renders the labeled 50/30/20 budget ring, switches observatory tracks, toggles motion, and expands the 3-tab drawer', () => {
      render(<BlueprintCurriculumExplorer />);

      expect(screen.getByText(/50 \/ 30 \/ 20 budget ring/i)).toBeInTheDocument();
      expect(screen.getByText('Needs')).toBeInTheDocument();
      expect(screen.getByText('Wants')).toBeInTheDocument();
      expect(screen.getByText('Savings')).toBeInTheDocument();
      expect(screen.getByText(/50\/30\/20 rule/i)).toBeInTheDocument();

      // Pause/Play motion control
      const pauseBtn = screen.getByRole('button', { name: /Pause motion/i });
      fireEvent.click(pauseBtn);
      expect(screen.getByRole('button', { name: /Play motion/i })).toBeInTheDocument();

      // Switch main observatory tracks
      fireEvent.click(screen.getByRole('tab', { name: /Banking & Safety/i }));
      expect(screen.getByText(/Scam-radar shield/i)).toBeInTheDocument();
      expect(
        screen.getByText(/How to spot common financial scams and fraud/i)
      ).toBeInTheDocument();

      fireEvent.click(screen.getByRole('tab', { name: /Future & Enterprise/i }));
      expect(screen.getByText(/Scenario trajectories/i)).toBeInTheDocument();
      expect(
        screen.getByText(/Using AI to test budget scenarios/i)
      ).toBeInTheDocument();

      // Expand full syllabus drawer & verify all 3 interactive tabs
      const expandBtn = screen.getByRole('button', {
        name: /Browse all 9 topics and 9 activities at once/i,
      });
      fireEvent.click(expandBtn);

      expect(
        screen.getByRole('tab', { name: /All 3 pillars side by side/i })
      ).toHaveAttribute('aria-selected', 'true');

      fireEvent.click(
        screen.getByRole('tab', { name: /What you will learn \(9\)/i })
      );
      expect(screen.getByText('09')).toBeInTheDocument();

      fireEvent.click(screen.getByRole('tab', { name: /Activities \(9\)/i }));
      expect(
        screen.getByText(/City visit to Tokaj with tasks to complete/i)
      ).toBeInTheDocument();
    });
  });

  describe('EurobarometerChart & ExchangeMomentsDeck', () => {
    it('renders all four 2023 Eurobarometer country scores cleanly', () => {
      render(<EurobarometerChart />);

      expect(screen.getByText('Romania')).toBeInTheDocument();
      expect(screen.getByText('13%')).toBeInTheDocument();
      expect(screen.getByText('Spain')).toBeInTheDocument();
      expect(screen.getByText('19%')).toBeInTheDocument();
      expect(screen.getByText('Hungary')).toBeInTheDocument();
      expect(screen.getByText('22%')).toBeInTheDocument();
      expect(screen.getByText('Czech Republic')).toBeInTheDocument();
      expect(screen.getAllByText('25%').length).toBeGreaterThanOrEqual(1);
    });

    it('cycles through real Orion exchange photos and opens Lightbox in ExchangeMomentsDeck', () => {
      render(<ExchangeMomentsDeck />);

      expect(
        screen.getByText(/Swapping stories, dishes, and traditions/i)
      ).toBeInTheDocument();
      expect(screen.getByText('01 / 03')).toBeInTheDocument();

      fireEvent.click(screen.getByRole('tab', { name: /40 people, one group/i }));
      expect(
        screen.getByText(/Ten days together turns four national groups/i)
      ).toBeInTheDocument();
      expect(screen.getByText('02 / 03')).toBeInTheDocument();

      fireEvent.click(
        screen.getByRole('button', { name: /Open full view: 40 people, one group/i })
      );
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      fireEvent.click(screen.getByRole('button', { name: /Close photo viewer/i }));
      expect(screen.queryByRole('dialog')).toBeNull();
    });
  });

  describe('ProgrammeFlightPlan', () => {
    it('switches between exchange phases and arrival/departure days along the 18 to 28 March ruler', () => {
      render(<ProgrammeFlightPlan />);

      // Default active phase: Into the topic
      expect(screen.getByText(/Phase 02: 21 to 25 March/i)).toBeInTheDocument();

      // Click Day 18 (Arrival)
      fireEvent.click(screen.getByRole('tab', { name: /18 March \(Arrival\)/i }));
      expect(screen.getByText(/18 March 2027 \(Arrival day\)/i)).toBeInTheDocument();

      // Click Day 19 (Welcome)
      fireEvent.click(screen.getByRole('tab', { name: /19 March \(Welcome\)/i }));
      expect(screen.getByText(/Phase 01: 19 to 20 March/i)).toBeInTheDocument();

      // Click Day 26 (Wrap-up)
      fireEvent.click(screen.getByRole('tab', { name: /26 March \(Wrap-up\)/i }));
      expect(screen.getByText(/Phase 03: 26 to 27 March/i)).toBeInTheDocument();

      // Click Day 28 (Departure)
      fireEvent.click(screen.getByRole('tab', { name: /28 March \(Departure\)/i }));
      expect(screen.getByText(/28 March 2027 \(Departure day\)/i)).toBeInTheDocument();
    });
  });

  describe('VenuePhotoShowcase', () => {
    it('renders venue photo strip and opens Lightbox for uploaded photos without filter tabs', () => {
      const photosWithOneUploaded = VENUE_PHOTO_SLOTS.map((slot, idx) => ({
        ...slot,
        hasFile: idx === 0,
      }));

      render(<VenuePhotoShowcase photos={photosWithOneUploaded} />);

      expect(screen.queryByRole('tab', { name: /Tokaj & region/i })).toBeNull();
      fireEvent.click(
        screen.getByRole('button', {
          name: /Open full view: Bodrogkeresztúr & the Tokaj hills/i,
        })
      );
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      fireEvent.click(screen.getByRole('button', { name: /Close photo viewer/i }));
      expect(screen.queryByRole('dialog')).toBeNull();
    });
  });

  describe('CountryTravelSelector', () => {
    it('switches countries and renders exact reimbursement cap, deposit rule, and live partner links', () => {
      render(<CountryTravelSelector />);

      expect(screen.getByText('€50 refundable deposit')).toBeInTheDocument();
      expect(screen.getAllByText('€56').length).toBeGreaterThanOrEqual(1);

      fireEvent.click(screen.getByRole('tab', { name: /Romania/i }));
      expect(screen.getByText('Travel tickets count as deposit')).toBeInTheDocument();
      const elemdiarLinks = screen.getAllByRole('link', { name: /Asociația Elemdiar/i });
      expect(elemdiarLinks[0]).toHaveAttribute('href', 'https://www.elemdiar.eu/');

      fireEvent.click(screen.getByRole('tab', { name: /Spain/i }));
      expect(screen.getAllByText('€309').length).toBeGreaterThanOrEqual(1);
      const txokosareaLinks = screen.getAllByRole('link', { name: /Txokosarea/i });
      expect(txokosareaLinks[0]).toHaveAttribute(
        'href',
        'https://coyotenetwork.eu/orgs/txokosarea'
      );

      fireEvent.click(screen.getByRole('tab', { name: /Czechia/i }));
      const novaeLinks = screen.getAllByRole('link', { name: /Youth Group Novae/i });
      expect(novaeLinks[0]).toHaveAttribute('href', 'https://novaeyouth.eu/');
    });
  });

  describe('FinancialBlueprintInfopackPage', () => {
    it('renders compressed single-scroll infopack with 10 per country, €50 HU deposit, 4 Apply CTAs, and zero em dashes', () => {
      const { container } = render(<FinancialBlueprintInfopackPage />);

      expect(
        screen.getByRole('heading', { level: 1, name: /The Financial Blueprint/i })
      ).toBeInTheDocument();
      expect(
        screen.getByText(/10 participants from each country/i)
      ).toBeInTheDocument();
      expect(screen.queryByText(/ReForest/i)).not.toBeInTheDocument();
      expect(
        screen.getByText(/2026-1-HU01-KA152-YOU-000399636/)
      ).toBeInTheDocument();
      expect(screen.getByText('€50 refundable deposit')).toBeInTheDocument();
      expect(
        screen.getByText(
          /Travel and deposit are refunded after the finalization of the exchange for each individual participant, including their dissemination/i
        )
      ).toBeInTheDocument();
      expect(screen.getByText(/Green travel:/i)).toBeInTheDocument();
      expect(screen.getByText(/Citizenship is not required/i)).toBeInTheDocument();
      expect(screen.getByTestId('reading-progress-bar')).toBeInTheDocument();
      expect(screen.getByText('€56')).toBeInTheDocument();
      expect(screen.getByText('€309')).toBeInTheDocument();
      expect(
        screen.getAllByText(/Betlehem Evangélikus Pihenőház/i).length
      ).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText(/31 January 2027/i).length).toBeGreaterThanOrEqual(1);
      expect(
        screen.getByText(/Available for all 9 activity days plus both travel days/i)
      ).toBeInTheDocument();
      expect(
        screen.getByText(/engage in dissemination after the project/i)
      ).toBeInTheDocument();

      // Funding disclaimer names the granting authority in the grant agreement
      expect(
        screen.getByText(
          /those of the European Union or Tempus Public Foundation\. Neither the European Union nor the granting authority can be held responsible/i
        )
      ).toBeInTheDocument();
      expect(container.textContent).not.toContain('EACEA');

      // Multiple Apply CTAs distributed across the single scroll + floating pill
      const applyLinks = screen.getAllByRole('link', {
        name: /Apply on Coyote Network/i,
      });
      expect(applyLinks.length).toBeGreaterThanOrEqual(4);
      expect(screen.getByTestId('floating-apply-pill')).toBeInTheDocument();

      // Verify zero em dashes anywhere in rendered text
      expect(container.textContent).not.toContain('—');
    });
  });
});
