export interface TermsTocItem {
  id: string;
  number: string;
  label: string;
}

export interface TermsSummaryItem {
  number: string;
  text: string;
  targetId: string;
  targetLabel: string;
}

export type TermsTextRun =
  | string
  | { text: string; strong: true }
  | { text: string; href: string; external?: boolean }
  | { text: string; email: string };

export interface TermsComparisonItem {
  title: string;
  subtitle: string;
  description: string;
  facts: Array<{ label: string; value: string }>;
}

export interface TermsTravelModeRule {
  mode: string;
  summary: string;
  covered: string;
  notCovered: string;
}

export type TermsBlock =
  | { kind: 'paragraph'; runs: TermsTextRun[] }
  | { kind: 'list'; items: TermsTextRun[][] }
  | { kind: 'comparison'; items: TermsComparisonItem[] }
  | { kind: 'travelModes'; items: TermsTravelModeRule[] }
  | { kind: 'note'; label: string; runs: TermsTextRun[] };

export interface TermsSection {
  id: string;
  number: string;
  title: string;
  tocLabel: string;
  blocks: TermsBlock[];
}

export const TERMS_LAST_UPDATED_LABEL =
  'Effective for upcoming and active Orion mobilities';

export const TERMS_AT_A_GLANCE: TermsSummaryItem[] = [
  {
    number: '01',
    text: 'Youth exchanges welcome ages 13 to 30; training courses are open to youth workers aged 16 and older.',
    targetId: 'eligibility-and-selection',
    targetLabel: 'Read section 02',
  },
  {
    number: '02',
    text: 'You pay no participation fee. Erasmus+ funding covers the programme, accommodation, meals, and travel within its distance limits.',
    targetId: 'costs',
    targetLabel: 'Read section 05',
  },
  {
    number: '03',
    text: 'You arrange and pay for your own travel and health insurance covering the entire trip, travel days included.',
    targetId: 'safety',
    targetLabel: 'Read section 09',
  },
  {
    number: '04',
    text: 'Alcohol and drugs are not allowed. You stay for the full programme, from the opening day through departure.',
    targetId: 'conduct',
    targetLabel: 'Read section 10',
  },
  {
    number: '05',
    text: 'Hand in every travel ticket and invoice no later than the final day of the activity.',
    targetId: 'reimbursement',
    targetLabel: 'Read section 07',
  },
];

export const TERMS_ACTIVITIES: TermsComparisonItem[] = [
  {
    title: 'Youth exchanges',
    subtitle: 'Ages 13 to 30',
    description:
      'Groups of young people from two or more countries spend several days learning through practice: workshops, debates, role plays, outdoor tasks, and group challenges shaped around a shared theme connected to the European Youth Goals. Every exchange spans three stages: preparation before you leave, the days together on site, and follow-up reflection after you return home.',
    facts: [
      { label: 'Format', value: 'Learning by doing across countries' },
      { label: 'Stages', value: 'Preparation, mobility, evaluation and follow-up' },
    ],
  },
  {
    title: 'Training courses',
    subtitle: 'Ages 16 and older',
    description:
      'Designed for youth workers, educators, trainers, and active volunteers who want to strengthen their craft. Sessions blend practical frameworks, lived experience, and peer exchange so the quality of youth work keeps growing across Europe.',
    facts: [
      { label: 'Format', value: 'Theory, practice, and peer learning' },
      { label: 'Upper age limit', value: 'None' },
    ],
  },
];

export const TERMS_TRAVEL_MODES: TermsTravelModeRule[] = [
  {
    mode: 'Air travel',
    summary:
      'We reimburse your flight ticket and, if needed, one additional cabin bag booked together with that ticket in the same transaction.',
    covered:
      'Base economy ticket plus at most one second cabin bag in the same booking.',
    notCovered:
      'Checked-in luggage (counted as your personal contribution), oversized baggage fees, and meals bought on board.',
  },
  {
    mode: 'Long-distance bus (FlixBus)',
    summary:
      'Standard FlixBus tickets already include one backpack and one larger travel bag.',
    covered: 'Standard ticket fare.',
    notCovered: 'Extra luggage add-ons beyond the standard allowance.',
  },
  {
    mode: 'Carpooling (car)',
    summary:
      'Shared car journeys qualify only when at least 3 participants ride together in the same vehicle.',
    covered:
      'Fuel calculated at an average rate of 7 L / 100 km across the route distance shown on Google Maps, plus road tax (vignette) bought via the official website or at a petrol station.',
    notCovered:
      'Any receipt that includes unrelated items alongside fuel or road tax (mixed receipts may be refused outright), and vignettes bought through unofficial third-party resellers.',
  },
];

export const TERMS_SECTIONS: TermsSection[] = [
  {
    id: 'activities',
    number: '01',
    title: 'What we run',
    tocLabel: 'What we run',
    blocks: [
      {
        kind: 'comparison',
        items: TERMS_ACTIVITIES,
      },
      {
        kind: 'paragraph',
        runs: [
          'Both formats run inside the Erasmus+ programme and follow the same expectations for quality, safety, and inclusion.',
        ],
      },
    ],
  },
  {
    id: 'eligibility-and-selection',
    number: '02',
    title: 'Who can join and how we choose',
    tocLabel: 'Who can join',
    blocks: [
      {
        kind: 'paragraph',
        runs: [
          'We keep applications straightforward and evaluate every candidate against the needs of the project rather than test scores or polished English.',
        ],
      },
      {
        kind: 'list',
        items: [
          [
            { text: 'Youth exchanges:', strong: true },
            ' Open to young people aged 13 to 30 (individual projects can narrow this bracket in their infopack) who commit to every phase from preparation to follow-up.',
          ],
          [
            { text: 'Training courses:', strong: true },
            ' Open to people active in youth work, including teachers, volunteers, facilitators, project coordinators, educators, and trainers, aged 16 or older with no upper age limit.',
          ],
          [
            { text: 'Language:', strong: true },
            ' You do not need fluent English to apply. Building confidence in a shared language is part of the learning process.',
          ],
          [
            { text: 'Application form:', strong: true },
            ' Every candidate applies by completing the project application form.',
          ],
          [
            { text: 'Priority on youth exchanges:', strong: true },
            ' We normally give priority to applicants with little or no previous Erasmus+ experience. If you have already joined past exchanges, you are still welcome to step in as a group leader, facilitator, or media contributor.',
          ],
          [
            { text: 'Criteria on training courses:', strong: true },
            ' Selection weighs your motivation, how closely the theme fits your current work, and what positive change you can bring back to your local community.',
          ],
          [
            { text: 'Fairness and inclusion:', strong: true },
            ' Selection follows transparent, non-discriminatory criteria, works toward gender balance, and provides tailored support for young people facing fewer opportunities.',
          ],
          [
            { text: 'Results:', strong: true },
            ' Every applicant hears back from us by email with the outcome.',
          ],
        ],
      },
    ],
  },
  {
    id: 'leaders-and-trainers',
    number: '03',
    title: 'Group leaders and trainers',
    tocLabel: 'Leaders and trainers',
    blocks: [
      {
        kind: 'paragraph',
        runs: [
          'Each national team joining a youth exchange travels with at least 1 group leader. Group leaders must be 18 or older (with no upper age limit), speak English at B2 level or higher, and hold practical experience supporting young people.',
        ],
      },
      {
        kind: 'paragraph',
        runs: [
          'On training courses, trainers and facilitators are chosen for their subject background, facilitation experience, and hands-on expertise.',
        ],
      },
    ],
  },
  {
    id: 'learning-and-youthpass',
    number: '04',
    title: 'What you take away',
    tocLabel: 'What you take away',
    blocks: [
      {
        kind: 'paragraph',
        runs: [
          'Our activities rely on non-formal education rather than classroom lectures. Expect to build personal, social, and professional skills alongside deeper intercultural understanding and a stronger sense of European citizenship.',
        ],
      },
      {
        kind: 'paragraph',
        runs: [
          'Once you complete the programme, you receive a ',
          { text: 'Youthpass certificate', strong: true },
          ', the European recognition tool documenting the competences you developed during the project.',
        ],
      },
    ],
  },
  {
    id: 'costs',
    number: '05',
    title: 'Funding and personal expenses',
    tocLabel: 'Funding and costs',
    blocks: [
      {
        kind: 'paragraph',
        runs: [
          'European Union funding through Erasmus+ makes our projects possible under a co-financing model. There is ',
          { text: 'no participation fee', strong: true },
          ' to join.',
        ],
      },
      {
        kind: 'list',
        items: [
          [
            { text: 'Covered by the grant:', strong: true },
            ' The learning programme and workshop materials, your accommodation and daily meals during the activity, and eligible travel up to the Erasmus+ distance limit.',
          ],
          [
            { text: 'Your co-funding contribution:', strong: true },
            ' You purchase your own travel and health insurance covering the trip. This policy is not reimbursed and represents your personal contribution to the project.',
          ],
          [
            { text: 'Personal extras:', strong: true },
            ' Discretionary spending such as extra snacks, checked-in luggage, optional extra days before or after the project, and similar personal items are paid by you.',
          ],
          [
            { text: 'No double funding:', strong: true },
            ' You confirm that you are not taking part in any other EU-funded mobility during the same dates, as EU funds cannot pay twice for the same period.',
          ],
        ],
      },
    ],
  },
  {
    id: 'travel',
    number: '06',
    title: 'Planning your trip',
    tocLabel: 'Planning your trip',
    blocks: [
      {
        kind: 'list',
        items: [
          [
            { text: 'Choose lower-emission options:', strong: true },
            ' Whenever the route allows it, travel green by train, long-distance bus, or carpooling.',
          ],
          [
            { text: 'Plan together first:', strong: true },
            ' Your group leader and our organising team map out the route with you. Whenever possible, national delegations travel together alongside their group leader.',
          ],
          [
            { text: 'Wait for route approval:', strong: true },
            ' Purchase tickets only for the exact itinerary agreed with our team.',
          ],
          [
            { text: 'Pack thoughtfully:', strong: true },
            ' Dress for the venue climate and season, and leave unnecessary valuables at home.',
          ],
        ],
      },
    ],
  },
  {
    id: 'reimbursement',
    number: '07',
    title: 'Travel reimbursement',
    tocLabel: 'Travel reimbursement',
    blocks: [
      {
        kind: 'paragraph',
        runs: [
          'We reimburse the cheapest eligible route between your home town (or the town of your sending organisation) and the project venue, up to the Erasmus+ cap stated in the project infopack. Only registered public transport tickets qualify. Taxis, parking charges, paid seat reservations, and business-class fares are not reimbursed.',
        ],
      },
      {
        kind: 'travelModes',
        items: TERMS_TRAVEL_MODES,
      },
      {
        kind: 'list',
        items: [
          [
            { text: 'Document deadline:', strong: true },
            ' Hand in every travel ticket and invoice by the final day of the activity.',
          ],
          [
            { text: 'Full attendance:', strong: true },
            ' Only participants who complete the full activity qualify for travel reimbursement.',
          ],
          [
            { text: 'How we transfer the funds:', strong: true },
            ' Reimbursements are sent in euro by bank transfer as a single consolidated payment per country to your group leader or sending organisation, who then pays each participant directly. If you do not yet know who receives your country transfer, ask our team and we will connect you.',
          ],
          [
            { text: 'After sharing results at home:', strong: true },
            ' Transfers are released once your national group finishes its local dissemination task, which we walk through during the programme. As a guide, each national group shares project outcomes with roughly 20 to 30 people back home.',
          ],
        ],
      },
    ],
  },
  {
    id: 'accommodation-and-meals',
    number: '08',
    title: 'Accommodation and meals',
    tocLabel: 'Accommodation and meals',
    blocks: [
      {
        kind: 'list',
        items: [
          [
            { text: 'Accommodation:', strong: true },
            ' You stay in a guesthouse or educational centre in shared rooms for 3 to 6 people, typically arranged by gender. Expect simple facilities and potentially limited internet access.',
          ],
          [
            { text: 'Room care and damage:', strong: true },
            ' Keep shared and sleeping spaces tidy during your stay. If carelessness leads to damaged furniture or equipment, you cover the cost of repair or replacement.',
          ],
          [
            { text: 'Quiet hours:', strong: true },
            ' Please keep noise down between 23:00 and 06:00 so everyone can rest.',
          ],
          [
            { text: 'Meals and water:', strong: true },
            ' Three meals a day and drinking water are provided throughout the activity.',
          ],
          [
            { text: 'Allergies and dietary needs:', strong: true },
            ' Let us know about allergies or special diets well before arrival. We make a genuine effort to pass every need to the kitchen, though we cannot guarantee that every specialised diet will be available.',
          ],
        ],
      },
    ],
  },
  {
    id: 'safety',
    number: '09',
    title: 'Safety, belongings, and insurance',
    tocLabel: 'Safety and insurance',
    blocks: [
      {
        kind: 'list',
        items: [
          [
            { text: 'Personal belongings:', strong: true },
            ' Look after your own things throughout the trip and activity. Orion cannot take responsibility if items are damaged, lost, or stolen, including phones, headphones, laptops, tablets, glasses, sunglasses, photo and video cameras, and other personal devices.',
          ],
          [
            { text: 'Venue access:', strong: true },
            ' Entry to the venue is strictly limited to registered participants and staff.',
          ],
          [
            { text: 'Prohibited items:', strong: true },
            ' Weapons, alcohol, and anything flammable or hazardous are strictly banned on site.',
          ],
          [
            { text: 'Health and travel insurance:', strong: true },
            ' You must hold valid health and travel insurance covering every day of the trip, including outbound and return travel days.',
          ],
          [
            { text: 'Participants under 18:', strong: true },
            ' If you are younger than 18, bring a signed consent form completed by your parent or legal guardian.',
          ],
        ],
      },
    ],
  },
  {
    id: 'conduct',
    number: '10',
    title: 'How we treat each other',
    tocLabel: 'Conduct',
    blocks: [
      {
        kind: 'list',
        items: [
          [
            { text: 'Zero substances:', strong: true },
            ' Alcohol, drugs, and any other mood-altering substances are prohibited for the full duration of the activity.',
          ],
          [
            { text: 'Smoking areas:', strong: true },
            ' Smoking is permitted only in clearly designated outdoor spaces.',
          ],
          [
            { text: 'Everyday respect:', strong: true },
            ' Treat every participant and staff member with care, look after the venue, show up on time, and take part actively in every session.',
          ],
          [
            { text: 'If rules are broken:', strong: true },
            ' A first breach leads to a formal warning (and if you are under 18, we also inform your parents or sending organisation). A second breach can result in being sent home early, and you pay for your own return journey.',
          ],
        ],
      },
    ],
  },
  {
    id: 'after-the-activity',
    number: '11',
    title: 'After the activity and media consent',
    tocLabel: 'After the activity',
    blocks: [
      {
        kind: 'list',
        items: [
          [
            { text: 'Reports and surveys:', strong: true },
            ' Complete the individual participant report sent by the European Commission along with our own evaluation questionnaires.',
          ],
          [
            { text: 'Community sharing:', strong: true },
            ' Put what you learned into action by sharing the project results back in your local community.',
          ],
          [
            { text: 'Privacy and personal data:', strong: true },
            ' Photos, videos, and personal information are handled in line with our ',
            { text: 'Privacy & Data Protection notice', href: '/privacy' },
            ' and the GDPR (Regulation (EU) 2016/679). We ask for your permission before publishing images of you, and you are free to withdraw that consent later.',
          ],
          [
            { text: 'Twice-signed media consent:', strong: true },
            ' Every participant signs photo and video consent twice: once when confirming their place, and once inside the participation declaration. If you would rather not appear in published photos or videos, tell our team and we will blur your face.',
          ],
        ],
      },
      {
        kind: 'note',
        label: 'Questions or consent withdrawal',
        runs: [
          'Write directly to ',
          { text: 'zeid@orionyouth.eu', email: 'zeid@orionyouth.eu' },
          ' if you want to ask about a rule, access or erase personal data, or withdraw photo consent.',
        ],
      },
    ],
  },
];

export const TERMS_TOC_ITEMS: TermsTocItem[] = TERMS_SECTIONS.map((section) => ({
  id: section.id,
  number: section.number,
  label: section.tocLabel,
}));
