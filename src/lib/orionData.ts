import {
  OpenCall,
  Project,
  TeamMember,
  AtlasNode,
  Coordinates,
  OpenCallFilters,
  ProjectFilters,
  GalleryItem,
} from '@/types/orion';

export const ORION_ORG = {
  legalName: 'Orion Fiatalok Informális Csoportja',
  legalNameLatin: 'Orion Informal Group of Young People',
  shortName: 'Orion',
  seat: 'Debrecen, Hungary',
  region: 'Észak-Alföld',
  postCode: '4027',
  organisationType: 'Group of Young People (Non-profit)',
  mainSector: 'Youthwork / Non-formal education',
  coordinates: { lat: 47.53, lng: 21.62 } as Coordinates,
  email: 'zeid@orionyouth.eu',
  gatewayPortalUrl: 'https://coyotenetwork.eu/',
  gatewayPortalLive: true as boolean,
  oid: '',
  grantReference: '2026-1-HU01-KA152-YOU-000399636',
  pifUrl: '',
  pifSummary:
    'Orion Fiatalok Informális Csoportja accredited Erasmus+ documentation and partner profile.',
  tagline: 'Create the brightest stars',
  shortBoilerplate:
    'Orion Fiatalok Informális Csoportja helps young people find direction, cross borders, and grow together.',
  boilerplateShort:
    'Orion Fiatalok Informális Csoportja helps young people find direction, cross borders, and grow together.',
  longBoilerplate:
    'Orion Fiatalok Informális Csoportja is an international youth initiative based in Debrecen, Hungary, that turns participation into memories, growth, and cross-cultural leadership. Guided by the idea of a constellation of young changemakers, we design high-impact Erasmus+ KA1 youth exchanges and non-formal educational mobilities.',
  boilerplateLong:
    'Orion Fiatalok Informális Csoportja is an international youth initiative based in Debrecen, Hungary, that turns participation into memories, growth, and cross-cultural leadership. Guided by the idea of a constellation of young changemakers, we design high-impact Erasmus+ KA1 youth exchanges and non-formal educational mobilities.',
  // English version of the disclaimer required by article 17.3 of the grant agreement.
  // Tempus Public Foundation is the granting authority, not EACEA.
  erasmusDisclaimer:
    'Funded by the European Union. Views and opinions expressed are however those of the author(s) only and do not necessarily reflect those of the European Union or Tempus Public Foundation. Neither the European Union nor the granting authority can be held responsible for them.',
  impactStats: [
    { label: 'First partnership completed', value: 'ReForest ’26' },
    { label: 'Next hosted exchange', value: 'The Financial Blueprint' },
    { label: 'Erasmus+ funded mobilities', value: '100%' },
  ],
} as const;

export const SEED_OPEN_CALLS: OpenCall[] = [
  {
    slug: 'the-financial-blueprint',
    title: 'The Financial Blueprint — Erasmus+ Youth Exchange',
    actionType: 'Youth Exchange',
    country: 'Hungary',
    city: 'Bodrogkeresztúr',
    venue: 'Betlehem Evangélikus Pihenőház, Bodrogkeresztúr, Hungary (Tokaj wine region)',
    coordinates: { lat: 48.16, lng: 21.36 },
    startDate: '2027-03-18',
    endDate: '2027-03-28',
    applicationDeadline: '2027-01-31',
    deadline: '2027-01-31',
    status: 'Open',
    ageRange: '18–26',
    participantsPerCountry: '10 participants',
    emotionalPayoff:
      'Come for the money skills, leave with friends from all over the world. Nine days of practical budgeting, simulations, and European teamwork in Hungary’s Tokaj wine region.',
    summary:
      'Hosted by Orion Fiatalok Informális Csoportja in Bodrogkeresztúr, Hungary (Tokaj wine region) from 18 to 28 March 2027. Bringing together 40 participants (10 per country) from Hungary, Romania, Spain, and the Czech Republic—with 50% priority for participants with fewer opportunities—for hands-on workshops, business simulations, AI budget scenarios, and co-creating a youth booklet of money tips.',
    dailyExperience: [
      {
        label: '19–20 March: Getting started',
        description:
          'Getting to know each other, teambuilding, an introduction to Erasmus+ and Youthpass, shared group rules, and working committees (party, social media, secret friend).',
      },
      {
        label: '21–25 March: Into the topic',
        description:
          'From the basics of economics to banking, inflation, scams and fraud, budgeting, AI scenarios, business decision games, and a city visit to Tokaj.',
      },
      {
        label: '26–27 March: Bringing it home',
        description:
          'Creating the booklet of money tips for young people, planning how to share results at home, final evaluation, Youthpass certificates, the secret friend reveal, and a farewell party.',
      },
    ],
    travelReimbursement: [
      { distanceBand: 'Hungary (Orion)', maxAmountEUR: 56 },
      { distanceBand: 'Romania (Asociația Elemdiar)', maxAmountEUR: 285 },
      { distanceBand: 'Czechia (Youth Group Novae)', maxAmountEUR: 285 },
      { distanceBand: 'Spain (Txokosarea)', maxAmountEUR: 309 },
    ],
    travelBands: [],
    reimbursementNotes:
      'All meals, accommodation at Betlehem Evangélikus Pihenőház, and activities are funded by Erasmus+. Travel is organised as green travel (trains, buses, or carpooling for most of the round trip whenever practical). Travel and deposit are refunded after the finalization of the exchange for each individual participant, including their dissemination, up to country limits (HU €56, RO €285, CZ €285, ES €309) upon submitting original tickets, invoices, and boarding passes. Deposit: €50 for participants from Hungary; travel tickets count as deposit for RO, ES, and CZ.',
    eligibility: [
      'Aged 18–26 and living in Hungary, Romania, Spain, or the Czech Republic',
      'Interested in money, economics, or entrepreneurship (perfect English is not required)',
      'Able to attend all 9 activity days plus both travel days (18–28 March 2027)',
      'Available to join online preparation meetings and engage in dissemination activities in your community after the project',
      'Mandatory travel insurance for 18–28 March 2027 covering medical emergencies, accidents and repatriation (bring your EHIC too if you have one)',
      'Half of each national group is prioritized for young people facing social, economic, geographical, or educational barriers',
    ],
    infopackUrl: '/open-calls/the-financial-blueprint/infopack',
    applicationMode: 'internal',
    externalFormUrl: 'https://coyotenetwork.eu/projects/financial-blueprint/apply',
    partnerOrgs: [
      'Orion Fiatalok Informális Csoportja (HU)',
      'Asociația Elemdiar (RO)',
      'Txokosarea (ES)',
      'Youth Group Novae (CZ)',
    ],
    themes: ['Financial Literacy', 'Economics & Entrepreneurship', 'AI Budgeting Tools', 'Social Inclusion'],
  },
  {
    slug: 'reforest-romania',
    title: 'ReForest — Erasmus+ Youth Exchange (Completed Cohort)',
    actionType: 'Youth Exchange',
    country: 'Romania',
    city: 'Lacu Roșu, Harghita',
    venue: 'Lacu Roșu Mountain Lodge, Harghita, Romania',
    coordinates: { lat: 46.78, lng: 25.78 },
    startDate: '2026-10-11',
    endDate: '2026-10-22',
    applicationDeadline: '2026-09-01',
    status: 'Closed',
    ageRange: '18–30',
    participantsPerCountry: '10 participants + 2 group leaders',
    emotionalPayoff:
      'Our completed October 2026 partnership mobility in the Carpathian Mountains with Asociația Agoje.',
    summary:
      'Orion’s partnership Youth Exchange in Harghita, Romania, hosted by Asociația Agoje alongside AzorEarth (Portugal) and Youth Group Novae (Czechia). Bringing together 40 youth changemakers and 8 group leaders across 12 days of ecological stream surveys, hands-on reforestation, and digital environmental campaigning.',
    dailyExperience: [
      {
        label: 'Digital Transformation for Ecology',
        description: 'Mapping environmental challenges and learning digital campaigning tools.',
      },
      {
        label: 'Hands-on Reforestation',
        description:
          'Fieldwork planting native saplings and alpine trail conservation near Cheile Bicazului.',
      },
      {
        label: 'Reflection & Community Action',
        description:
          'Youthpass self-assessment, intercultural reflection circles, and local follow-up initiatives.',
      },
    ],
    travelReimbursement: [],
    travelBands: [],
    reimbursementNotes: 'Completed in October 2026.',
    eligibility: ['Completed cohort (October 2026)'],
    infopackUrl: 'https://www.agoje.eu/our-projects/reforest',
    applicationMode: 'external',
    externalFormUrl: 'https://www.agoje.eu/our-projects/reforest',
    partnerOrgs: [
      'Asociația Agoje (RO)',
      'AzorEarth (PT)',
      'Youth Group Novae (CZ)',
      'Orion Fiatalok Informális Csoportja (HU)',
    ],
    themes: ['Reforestation', 'Environmental Stewardship', 'Youth Exchange'],
  },
];

export const SEED_PROJECTS: Project[] = [
  {
    slug: 'the-financial-blueprint',
    title: 'The Financial Blueprint — Erasmus+ Youth Exchange',
    actionType: 'Youth Exchange',
    status: 'Upcoming',
    locationLabel: 'Betlehem Evangélikus Pihenőház, Bodrogkeresztúr, Hungary (Tokaj wine region)',
    country: 'Hungary',
    coordinates: { lat: 48.16, lng: 21.36 },
    startDate: '2027-03-18',
    endDate: '2027-03-28',
    dateLabel: '18–28 March 2027',
    partners: [
      'Orion Fiatalok Informális Csoportja (HU)',
      'Asociația Elemdiar (RO)',
      'Txokosarea (ES)',
      'Youth Group Novae (CZ)',
    ],
    grantReference: '2026-1-HU01-KA152-YOU-000399636',
    focus:
      'Youth financial literacy, everyday economics, anti-fraud awareness, business simulations, and AI budgeting tools',
    summary:
      'Orion’s hosted Erasmus+ Youth Exchange in Bodrogkeresztúr, Hungary (Tokaj wine region) from 18 to 28 March 2027. Bringing together 40 participants (10 per country, aged 18–26) from Hungary, Romania, Spain, and the Czech Republic for hands-on workshops, budgeting and business simulations, and co-creating a youth money tips booklet.',
    emotionalSummary:
      'Come for the money skills, leave with friends from all over the world.',
    impactMetrics: [
      {
        label: 'Participants',
        value: '40',
        detail: '10 participants per country',
      },
      {
        label: 'Partner nations',
        value: '4',
        detail: 'Hungary, Romania, Spain, Czech Republic',
      },
      {
        label: 'Mobility duration',
        value: '9 activity days',
        detail: '18–28 March 2027 (+ 2 travel days) in Bodrogkeresztúr (Tokaj)',
      },
      {
        label: 'Target age range',
        value: '18–26',
        detail: '50% priority for youth with fewer opportunities',
      },
    ],
    gallery: [],
    quotes: [
      {
        quote:
          'We created The Financial Blueprint because every young person deserves practical tools to manage money and plan their future with confidence.',
        name: 'Zeid Isaac',
        country: 'Hungary',
        role: 'Orion Fiatalok Informális Csoportja',
      },
    ],
    partnerLogos: [
      { name: 'Orion Fiatalok Informális Csoportja', country: 'Hungary' },
      { name: 'Asociația Elemdiar', country: 'Romania' },
      { name: 'Txokosarea', country: 'Spain' },
      { name: 'Youth Group Novae', country: 'Czech Republic' },
    ],
  },
  {
    slug: 'reforest',
    title: 'ReForest — Erasmus+ Youth Exchange',
    actionType: 'Youth Exchange',
    status: 'Completed',
    locationLabel: 'Lacu Roșu Mountain Lodge, Harghita, Romania',
    country: 'Romania',
    coordinates: { lat: 46.78, lng: 25.78 },
    startDate: '2026-10-11',
    endDate: '2026-10-22',
    dateLabel: 'October 11–22, 2026',
    partners: [
      'Asociația Agoje (RO)',
      'AzorEarth (PT)',
      'Youth Group Novae (CZ)',
      'Orion Fiatalok Informális Csoportja (HU)',
    ],
    focus: 'Environmental stewardship, hands-on reforestation, and digital ecological transformation',
    summary:
      '40 young people and 8 leaders from Romania, Portugal, Czechia, and Hungary convened in the Harghita mountains for 12 days (October 11–22, 2026, including arrival and departure days) to plant native saplings, conduct ecological stream surveys, and build lasting European solidarity.',
    emotionalSummary:
      'In the quiet mist of Lacu Roșu, we learned that planting trees is really planting faith in each other.',
    impactMetrics: [
      {
        label: 'Young changemakers',
        value: '40 + 8',
        detail: '10 youth + 2 leaders per delegation',
      },
      {
        label: 'Partner countries',
        value: '4',
        detail: 'Romania, Portugal, Czechia, Hungary',
      },
      {
        label: 'Mobility duration',
        value: '12 days',
        detail: 'October 11–22, 2026 at Lacu Roșu',
      },
      {
        label: 'Seedlings planted',
        value: '1,000+',
        detail: 'Native fir & spruce across Harghita',
      },
    ],
    gallery: [
      {
        src: '/images/projects/reforest-2.jpg',
        alt: 'The international cohort of 40 youth participants and 8 group leaders holding official European Union, ReForest, and Asociația Agoje banners on an alpine meadow in Lacu Roșu',
        caption: 'European solidarity in the Carpathians: 40 youth changemakers and 8 group leaders from Romania, Portugal, Czechia, and Hungary at the completion of ReForest in Lacu Roșu',
        category: 'Community & Culture',
        date: 'October 2026',
        location: 'Lacu Roșu, Harghita, Romania',
        photographer: 'Asociația Agoje & Orion Fiatalok Informális Csoportja',
        featured: true,
        projectTitle: 'ReForest — Erasmus+ Youth Exchange',
        projectSlug: 'reforest',
      },
      {
        src: '/images/projects/reforest-3.jpg',
        alt: 'Youth participants using mattocks and spades to plant native fir and spruce saplings on a steep Harghita mountain slope',
        caption: 'Hands-on ecological action: volunteers planting native fir and spruce saplings across the upper Harghita mountain slopes',
        category: 'Field Action',
        date: 'October 2026',
        location: 'Harghita Mountains, Romania',
        photographer: 'Orion Field Archive',
        projectTitle: 'ReForest — Erasmus+ Youth Exchange',
        projectSlug: 'reforest',
      },
      {
        src: '/images/projects/reforest-1.jpg',
        alt: 'Participants laughing and proudly presenting their illustrated Česko nature poster during an intercultural delegation workshop in the mountain lodge',
        caption: 'Intercultural learning night: national delegation presentation exploring Czech biodiversity, folklore, and youth climate advocacy inside the lodge',
        category: 'Workshops',
        date: 'October 2026',
        location: 'Lacu Roșu Mountain Lodge, Romania',
        photographer: 'Asociația Agoje & Orion Fiatalok Informális Csoportja',
        projectTitle: 'ReForest — Erasmus+ Youth Exchange',
        projectSlug: 'reforest',
      },
    ],
    quotes: [
      {
        quote:
          'ReForest showed me how non-formal education makes ecological theory real, urgent, and deeply human. Waking up in the Carpathian mist to plant saplings alongside peers from across Europe changed how I see citizenship.',
        name: 'Kemal',
        age: 22,
        country: 'Participant',
        role: 'Youth Exchange Participant',
      },
    ],
    partnerLogos: [
      { name: 'Asociația Agoje', country: 'Romania' },
      { name: 'AzorEarth', country: 'Portugal' },
      { name: 'Youth Group Novae', country: 'Czechia' },
      { name: 'Orion Fiatalok Informális Csoportja', country: 'Hungary' },
    ],
  },
];

export const SEED_TEAM: TeamMember[] = [
  {
    id: 'zeid-isaac',
    name: 'Zeid Isaac',
    role: 'Group Leader, Strategic Planning & Cross-Cultural Pedagogy',
    focus: 'Commerce & Marketing, International English Educator, Fencing Coach',
    bio: 'Zeid combines the discipline of a competitive athlete with the adaptability of an international educator. A Commerce and Marketing student with three years of entrepreneurial experience, he oversees Orion’s strategic planning and partnership management. As an international resident actively teaching English to Hungarian children, he bridges linguistic and cultural gaps in high-pressure environments, drawing on five years of competitive fencing coaching and volunteer work with special needs youth to lead projects that are as inclusive as they are organized.',
    highlights: [
      'Strategic planning & partnerships',
      'English educator for Hungarian youth',
      '5 years competitive fencing coaching',
      'Special needs youth volunteering',
    ],
    coordinates: { lat: 47.53, lng: 21.62 },
  },
  {
    id: 'roberta-szabo',
    name: 'Roberta Szabó',
    role: 'Intercultural Communication & Community Building',
    focus: 'HÖOK Diaspora Mentoring & Hungarian Cultural Heritage',
    bio: 'Roberta is an expert in intercultural communication with a deep commitment to community building. As an active member of the National Union of Students in Hungary (HÖOK) Diaspora Mentoring Program, she supports students from diverse backgrounds in navigating their life in Hungary. She brings over a decade of discipline from Hungarian folk dancing to foster teamwork and cultural pride, and is fluent in Dutch, German, and English.',
    languages: ['Hungarian', 'English', 'Dutch', 'German'],
    highlights: [
      'HÖOK Diaspora Mentoring Program',
      '10+ years Hungarian folk dancing',
      'Fluent in Dutch, German & English',
    ],
    coordinates: { lat: 47.53, lng: 21.62 },
  },
  {
    id: 'jazmin-szabo',
    name: 'Jázmin Szabó',
    role: 'Information Management & Public Relations',
    focus: 'Library Science (ELTE), Knowledge Management & Student Union Outreach',
    bio: 'Jázmin specializes in Information Management and Public Relations. A graduate in Library Science (ELTE) with a focus on Knowledge Management, she served in the Foreign Affairs office of the Students’ Union, managing outreach and community building for international students. With practical experience in photography, advertising, peer mentoring, and her own Erasmus semester, she leads Orion’s knowledge archiving and mobility advocacy.',
    highlights: [
      'ELTE Library Science & Knowledge Management',
      'Students’ Union Foreign Affairs outreach',
      'Photography, PR & peer mentoring',
    ],
    coordinates: { lat: 47.53, lng: 21.62 },
  },
  {
    id: 'jordan-smith',
    name: 'Jordan Smith',
    role: 'Facilitator, Operations & Event Management',
    focus: 'AIESEC Marketing Leadership, Crisis-Relief Fundraising & English Education',
    bio: 'Jordan offers strong operational leadership and event management skills. During his time with AIESEC, he held a leadership role overseeing a marketing team and organizing successful fundraising events for crisis relief. With a background in teaching English and supporting peers academically, he adapts seamlessly to different learning styles and brings a business mindset to efficient logistics, team cohesion, and practical problem-solving.',
    highlights: [
      'AIESEC marketing & event leadership',
      'Crisis-relief fundraising coordination',
      'English teaching & academic peer support',
    ],
    coordinates: { lat: 47.53, lng: 21.62 },
  },
  {
    id: 'mehmet-ismail',
    name: 'Mehmet Ismail',
    role: 'Organizational Leadership & Narrative Dissemination',
    focus: 'Professional Writing, Literary Society Management & Cross-Border Logistics',
    bio: 'Mehmet combines proven organizational leadership with professional writing expertise. With several years of ghostwriting experience, he possesses the narrative skills to document and disseminate project results effectively. His track record includes founding acting and environmental clubs, serving two years as Manager during a four-year tenure in a student literary society, securing top awards in competitive public speaking, and coordinating cross-border travel as a DiscoverEU team leader.',
    highlights: [
      'Professional writing & result dissemination',
      'Literary society manager & public speaking',
      'DiscoverEU cross-border travel coordination',
    ],
    coordinates: { lat: 47.53, lng: 21.62 },
  },
];

/* ==========================================================================
   Helper & Formatter Functions
   ========================================================================== */

export function formatCoordinates(coords: Coordinates): string {
  const latStr = `${Math.abs(coords.lat).toFixed(2)}° ${coords.lat >= 0 ? 'N' : 'S'}`;
  const lngStr = `${Math.abs(coords.lng).toFixed(2)}° ${coords.lng >= 0 ? 'E' : 'W'}`;
  return `${latStr}, ${lngStr}`;
}

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

export function formatDateRange(startIso: string, endIso: string): string {
  if (!startIso) return '';
  if (!endIso) return startIso;

  const [sYear, sMonth, sDay] = startIso.split('-').map((v) => parseInt(v, 10));
  const [eYear, eMonth, eDay] = endIso.split('-').map((v) => parseInt(v, 10));

  if (!sYear || !sMonth || !sDay || !eYear || !eMonth || !eDay) {
    return `${startIso} – ${endIso}`;
  }

  const sMonthLabel = MONTHS[sMonth - 1] ?? '';
  const eMonthLabel = MONTHS[eMonth - 1] ?? '';

  if (sYear === eYear && sMonth === eMonth) {
    return `${sDay}–${eDay} ${sMonthLabel} ${sYear}`;
  }
  if (sYear === eYear) {
    return `${sDay} ${sMonthLabel} – ${eDay} ${eMonthLabel} ${sYear}`;
  }
  return `${sDay} ${sMonthLabel} ${sYear} – ${eDay} ${eMonthLabel} ${eYear}`;
}

/* ==========================================================================
   Data Accessors
   ========================================================================== */

export function getOpenCalls(filters?: OpenCallFilters): OpenCall[] {
  let list = [...SEED_OPEN_CALLS];

  if (!filters) return list;

  if (filters.actionType && filters.actionType !== 'all') {
    list = list.filter((call) => call.actionType === filters.actionType);
  }
  if (filters.status && filters.status !== 'all') {
    list = list.filter((call) => call.status === filters.status);
  }
  if (filters.country && filters.country !== 'all') {
    const norm = filters.country.trim().toLowerCase();
    list = list.filter((call) => call.country.toLowerCase() === norm);
  }

  return list;
}

export function getOpenCallBySlug(slug: string): OpenCall | undefined {
  return SEED_OPEN_CALLS.find((call) => call.slug === slug);
}

export function getProjects(filters?: ProjectFilters): Project[] {
  let list = [...SEED_PROJECTS];

  if (!filters) return list;

  if (filters.actionType && filters.actionType !== 'all') {
    const norm = filters.actionType.trim().toLowerCase();
    list = list.filter((p) => p.actionType.toLowerCase().includes(norm));
  }
  if (filters.status && filters.status !== 'all') {
    list = list.filter((p) => p.status === filters.status);
  }
  if (filters.country && filters.country !== 'all') {
    const norm = filters.country.trim().toLowerCase();
    list = list.filter((p) => p.country.toLowerCase() === norm);
  }

  return list;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return SEED_PROJECTS.find((p) => p.slug === slug);
}

export function getAllGalleryItems(): GalleryItem[] {
  return SEED_PROJECTS.flatMap((project) =>
    project.gallery.map((item) => ({
      ...item,
      projectTitle: item.projectTitle || project.title,
      projectSlug: item.projectSlug || project.slug,
    }))
  );
}

export function getTeam(): TeamMember[] {
  return [...SEED_TEAM];
}

export function getAtlasNodes(): AtlasNode[] {
  const hqNode: AtlasNode = {
    id: 'orion-hq',
    kind: 'hq',
    title: 'Orion Headquarters — Debrecen',
    coordinates: ORION_ORG.coordinates,
    dateLabel: 'Youth-led group, Debrecen, Hungary',
    statusLabel: 'Home base',
    summary:
      'A youth-led team in Debrecen designing and hosting fully funded Erasmus+ youth exchanges. We send local residents abroad, host international cohorts in Hungary, and build practical skills through hands-on learning.',
    href: '/about',
    ctaLabel: 'Meet our team',
  };

  const reforestProjectNode: AtlasNode = {
    id: 'project-reforest',
    kind: 'project',
    title: 'ReForest — Transylvania, Romania',
    coordinates: { lat: 46.78, lng: 25.78 },
    dateLabel: 'October 11–22, 2026, Partnership with Asociația Agoje',
    statusLabel: 'Completed',
    summary:
      'Our first partnership Erasmus+ Youth Exchange in Lacu Roșu Mountain Lodge, Harghita, Romania.',
    href: '/projects/reforest',
    ctaLabel: 'Read ReForest story',
  };

  const blueprintCallNode: AtlasNode = {
    id: 'call-the-financial-blueprint',
    kind: 'open-call',
    title: 'The Financial Blueprint — Hungary',
    coordinates: { lat: 48.16, lng: 21.36 },
    dateLabel: '18–28 March 2027, Bodrogkeresztúr (Tokaj)',
    statusLabel: 'Open',
    summary:
      'Orion’s hosted Erasmus+ Youth Exchange in Bodrogkeresztúr, Hungary (Tokaj wine region) from 18 to 28 March 2027. Applications are open on the Coyote Network Portal until 31 January 2027.',
    href: '/open-calls/the-financial-blueprint/infopack',
    ctaLabel: 'Read infopack & apply',
  };

  const partnerNode: AtlasNode = {
    id: 'partner-horizon',
    kind: 'open-call',
    title: 'Next Horizon — Partner With Orion',
    coordinates: { lat: 47.53, lng: 21.62 },
    dateLabel: '2026–2027 Erasmus+ KA1 & KA2 Consortia',
    statusLabel: 'Open',
    summary:
      'Represent an international youth NGO? Partner with Orion Fiatalok Informális Csoportja for upcoming Youth Exchanges and training courses.',
    href: '/partners',
    ctaLabel: 'Partner dossier',
  };

  return [hqNode, reforestProjectNode, blueprintCallNode, partnerNode];
}
