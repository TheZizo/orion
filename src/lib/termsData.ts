export interface TermsSummaryCard {
  sectionRef: string;
  sectionId: string;
  title: string;
  summary: string;
}

export interface TermsInlineSegment {
  text: string;
  bold?: boolean;
  sectionLink?: string;
  externalHref?: string;
}

export interface TermsPoint {
  code: string;
  segments: TermsInlineSegment[];
  bullets?: Array<TermsInlineSegment[]>;
  closingNote?: string;
}

export interface TermsSection {
  id: string;
  number: string;
  title: string;
  points: TermsPoint[];
}

export const TERMS_SUMMARY_CARDS: TermsSummaryCard[] = [
  {
    sectionRef: '§ 5',
    sectionId: 'section-5',
    title: 'Free to join',
    summary:
      'There is no participation fee. Erasmus+ covers accommodation, meals and the most economical travel. You only pay for your own travel insurance.',
  },
  {
    sectionRef: '§ 9',
    sectionId: 'section-9',
    title: 'Travel is paid back afterwards',
    summary:
      'Buy the planned ticket, stay for the whole exchange and send us PDF proof within 5 days. We refund the most economical fare.',
  },
  {
    sectionRef: '§ 10',
    sectionId: 'section-10',
    title: 'Two insurance documents',
    summary:
      'Bring a European Health Insurance Card and travel insurance that covers the whole exchange, travel days included.',
  },
  {
    sectionRef: '§ 7',
    sectionId: 'section-7',
    title: 'Simple, shared rooms',
    summary:
      '3 to 6 people per room, shared bathrooms and slow or no internet. Bring your own towel and toiletries.',
  },
  {
    sectionRef: '§ 11',
    sectionId: 'section-11',
    title: 'No alcohol or drugs',
    summary:
      'Break the code of conduct twice and you go home early, paying your own travel costs.',
  },
  {
    sectionRef: '§ 12',
    sectionId: 'section-12',
    title: 'Photos and feedback',
    summary:
      'You agree to be photographed and filmed, and to fill in the EU participant report afterwards.',
  },
];

export const TERMS_SECTIONS: TermsSection[] = [
  {
    id: 'section-1',
    number: '01',
    title: 'About youth exchanges',
    points: [
      {
        code: '1.1',
        segments: [
          {
            text: 'A youth exchange is a meeting of groups of young people from at least two different countries. They come together for a short period to run a non-formal learning programme on a topic that interests them, inspired by the European Youth Goals. The programme mixes workshops, exercises, debates, role-plays, simulations, outdoor activities and more.',
          },
        ],
      },
      {
        code: '1.2',
        segments: [
          {
            text: 'The learning period includes planning before the application, a preparation phase before the exchange, and evaluation and follow-up after it.',
          },
        ],
      },
    ],
  },
  {
    id: 'section-2',
    number: '02',
    title: 'Who can take part and how we select',
    points: [
      {
        code: '2.1',
        segments: [
          { text: 'Our target audience is young people aged ' },
          { text: '18–26', bold: true },
          {
            text: ' (or the specific age range stated in the project infopack) who are interested in the project’s topic and willing to take part in all of its phases: planning, preparation, implementation and follow-up.',
          },
        ],
      },
      {
        code: '2.2',
        segments: [
          {
            text: 'Eligible participants are young people within the project’s age range who live in the country of their sending organisation.',
          },
        ],
      },
      {
        code: '2.3',
        segments: [
          {
            text: 'You do not need to speak fluent English. Improving your skills in more than one language is one of the learning aims of a youth exchange.',
          },
        ],
      },
      {
        code: '2.4',
        segments: [
          {
            text: 'To apply, fill in the application form with your contact details, general information, motivation and previous experience.',
          },
        ],
      },
      {
        code: '2.5',
        segments: [
          {
            text: 'Priority goes to young people with no or very little experience of youth exchanges. If you have taken part in more than two, we expect you to help run the project and take on responsibilities, for example as a group leader, by facilitating sessions, or by helping the project coordinator with logistics or the media team.',
          },
        ],
      },
      {
        code: '2.6',
        segments: [
          {
            text: 'Our selection process is fair and non-discriminatory, and we aim for gender equality.',
          },
        ],
      },
      {
        code: '2.7',
        segments: [
          {
            text: 'We promote and encourage the full participation of young people facing fewer opportunities. Any information about the obstacles you face stays confidential, and we give these participants extra mentoring and support.',
          },
        ],
      },
      {
        code: '2.8',
        segments: [
          { text: 'We tell every applicant the selection results by email.' },
        ],
      },
    ],
  },
  {
    id: 'section-3',
    number: '03',
    title: 'Organisers and group leaders',
    points: [
      {
        code: '3.1',
        segments: [
          {
            text: 'Every youth exchange involves group leaders. They support participants and look after the quality of their learning during the exchange. They also make sure the environment is safe, respectful and non-discriminatory, and that participants are protected.',
          },
        ],
      },
      {
        code: '3.2',
        segments: [
          { text: 'Each national group is accompanied by at least one group leader.' },
        ],
      },
      {
        code: '3.3',
        segments: [
          { text: 'Group leaders must be over 18. There is no upper age limit.' },
        ],
      },
      {
        code: '3.4',
        segments: [
          {
            text: 'Group leaders must speak English at least at a conversational (B2) level and have experience working with young people, for example as a youth worker, teacher, trainer, or volunteer in an organisation or camp.',
          },
        ],
      },
    ],
  },
  {
    id: 'section-4',
    number: '04',
    title: 'Learning and recognition',
    points: [
      {
        code: '4.1',
        segments: [
          {
            text: 'Erasmus+ supports the non-formal learning mobility of young people through youth exchanges. The aim is to engage and empower young people to become active citizens, connect them to the European project, and help them develop competences for life and their professional future.',
          },
        ],
      },
      {
        code: '4.2',
        segments: [{ text: 'More specifically, youth exchanges aim to:' }],
        bullets: [
          [
            {
              text: 'foster intercultural dialogue and learning, and a feeling of being European',
            },
          ],
          [{ text: 'develop young people’s skills and attitudes' }],
          [
            {
              text: 'strengthen European values and break down prejudices and stereotypes',
            },
          ],
          [
            {
              text: 'raise awareness of socially relevant topics and so encourage engagement in society and active participation',
            },
          ],
        ],
      },
      {
        code: '4.3',
        segments: [
          { text: 'By taking part in a youth exchange, you receive a ' },
          { text: 'Youthpass certificate', bold: true },
          {
            text: '. Youthpass is the process for recognising competences developed in Erasmus+ Youth projects. With it, your participation can be recognised as an educational experience and a period of non-formal and informal learning.',
          },
        ],
      },
    ],
  },
  {
    id: 'section-5',
    number: '05',
    title: 'Funding and costs',
    points: [
      {
        code: '5.1',
        segments: [
          {
            text: 'EU grant funding makes possible youth exchanges that could not happen without it, and it works on the principle of co-financing. This means the EU grant may not cover the entire cost of the project, so part of it must be funded from sources other than the EU grant.',
          },
        ],
      },
      {
        code: '5.2',
        segments: [{ text: 'From the EU grant we cover:' }],
        bullets: [
          [{ text: 'the cost of organising the exchange' }],
          [{ text: 'accommodation at the venue' }],
          [{ text: 'food at the venue' }],
          [
            { text: 'the most economical travel, as described in ' },
            { text: 'section 6', sectionLink: 'section-6' },
            { text: ' and ' },
            { text: 'section 9', sectionLink: 'section-9' },
          ],
        ],
      },
      {
        code: '5.3',
        segments: [
          { text: 'Participants pay ' },
          { text: 'no participation fee', bold: true },
          { text: ' to the organisers. You must, however, get ' },
          { text: 'travel insurance', bold: true },
          { text: '. It is not reimbursed and counts as your co-funding of the project.' },
        ],
      },
      {
        code: '5.4',
        segments: [
          {
            text: 'We want the exchange to be accessible and free of financial barriers, especially for participants facing fewer opportunities. If you follow the recommendations in these terms, you can take part without any additional cost.',
          },
        ],
      },
      {
        code: '5.5',
        segments: [
          {
            text: 'Costs that are not directly related or essential to the exchange can be paid by participants themselves, if they want. For example:',
          },
        ],
        bullets: [
          [{ text: 'snacks, extra food and non-alcoholic drinks' }],
          [{ text: 'entrance fees and entertainment during free time' }],
          [
            {
              text: 'non-essential travel costs, such as higher-class tickets, priority boarding, extra luggage or taxis',
            },
          ],
          [{ text: 'accommodation before or after the exchange' }],
          [{ text: 'vaccinations, medical certificates and tests' }],
        ],
      },
      {
        code: '5.6',
        segments: [
          { text: 'No double funding. ', bold: true },
          {
            text: 'Each EU-funded project can receive only one grant from the EU budget per beneficiary, and the same costs can never be financed twice by the EU budget. To avoid this, applicants must state the sources and amounts of any other funding received or applied for in the same year. None of your other activities or expenses may be financed by the EU for the whole duration of the exchange, travel days included. You must declare that you are not taking part in any other EU-funded activity or programme (such as Erasmus+ or the European Solidarity Corps) at the same time.',
          },
        ],
      },
    ],
  },
  {
    id: 'section-6',
    number: '06',
    title: 'Travel and practical matters',
    points: [
      {
        code: '6.1',
        segments: [
          { text: 'We encourage and prefer ' },
          { text: 'green travel', bold: true },
          {
            text: ': low-emission transport, such as bus, train or car-pooling, for the main part of the journey (at least 50% of it).',
          },
        ],
      },
      {
        code: '6.2',
        segments: [
          {
            text: 'The coordinator and the group leaders plan the route and means of transport, considering sustainability, participants’ safety and price.',
          },
        ],
      },
      {
        code: '6.3',
        segments: [
          {
            text: 'Participants from the same country travel to the venue together as a group, with their group leader.',
          },
        ],
      },
      {
        code: '6.4',
        segments: [
          {
            text: 'When the plan uses public transport, for example a plane or train, you buy your own ticket for the planned route. We reimburse it after the exchange under the rules in ',
          },
          { text: 'section 9', sectionLink: 'section-9' },
          { text: '.' },
        ],
      },
      {
        code: '6.5',
        segments: [
          {
            text: 'If you cannot afford to buy the ticket, the organisers buy it for you and you pay a ',
          },
          { text: 'refundable 50 EUR deposit', bold: true },
          {
            text: ' (or the deposit amount stated in the project infopack). We return it after the exchange, or use it to change the name on the ticket if you cancel your participation.',
          },
        ],
      },
      {
        code: '6.6',
        segments: [
          {
            text: 'Sometimes the organisers buy public transport tickets for the whole group. In that case every participant pays the refundable deposit, which is returned after the exchange or used for a name change if they cancel.',
          },
        ],
      },
      {
        code: '6.7',
        segments: [{ text: 'What to pack:' }],
        bullets: [
          [
            {
              text: 'clothes for the weather at the venue (check the forecast before you leave)',
            },
          ],
          [
            {
              text: 'comfortable clothes and shoes for indoor and outdoor activities that you don’t mind getting dirty',
            },
          ],
          [
            {
              text: 'slippers, towels, shampoo, toothpaste and other toiletries, as the accommodation does not provide them',
            },
          ],
          [
            {
              text: 'anything the project’s infopack asks for, such as a swimsuit or a waterproof jacket',
            },
          ],
        ],
        closingNote: 'Do not bring valuables you don’t need for the exchange.',
      },
    ],
  },
  {
    id: 'section-7',
    number: '07',
    title: 'Venue and accommodation',
    points: [
      {
        code: '7.1',
        segments: [
          {
            text: 'Youth exchanges usually take place in tourist-type accommodation, so rooms and buildings are simply equipped and furnished.',
          },
        ],
      },
      {
        code: '7.2',
        segments: [
          {
            text: 'Hairdryers and washing machines are not provided. Pack enough clothes for the whole exchange, or be ready to wash them by hand.',
          },
        ],
      },
      {
        code: '7.3',
        segments: [
          {
            text: 'You will share a room with 3–6 people, grouped by gender. Bathrooms are usually shared.',
          },
        ],
      },
      {
        code: '7.4',
        segments: [
          {
            text: 'There is usually no internet at the venue, or it is very slow. Be prepared to be offline.',
          },
        ],
      },
      {
        code: '7.5',
        segments: [
          {
            text: 'If you damage or destroy any property of the accommodation, you pay for it after agreement with the owner or manager of the building.',
          },
        ],
      },
      {
        code: '7.6',
        segments: [
          {
            text: 'There is no cleaning service. Participants keep the common rooms and their own rooms tidy.',
          },
        ],
      },
      {
        code: '7.7',
        segments: [
          {
            text: 'Most accommodation has quiet hours from 11 p.m. to 6 a.m. Please respect them: don’t shout, run in the corridors, slam doors or otherwise disturb the night’s peace.',
          },
        ],
      },
    ],
  },
  {
    id: 'section-8',
    number: '08',
    title: 'Food',
    points: [
      {
        code: '8.1',
        segments: [
          {
            text: 'Three meals a day are provided: breakfast, lunch and dinner. They are mostly classic dishes of the host country, using local food as much as possible.',
          },
        ],
      },
      {
        code: '8.2',
        segments: [
          { text: 'Clean drinking water is available throughout the stay.' },
        ],
      },
      {
        code: '8.3',
        segments: [
          {
            text: 'Report any dietary requirements in your application form, before the exchange.',
          },
        ],
      },
      {
        code: '8.4',
        segments: [
          {
            text: 'From experience, accommodation chefs cannot always cook for specific diets (keto, vegetarian, vegan, lactose-free, gluten-free, etc.), so we cannot guarantee that the menu will fully meet your needs. If you have a specific diet, we recommend checking with the organisers before applying. If you decide to apply anyway, we will do our best to meet your needs, but your diet might not be fully provided and you will need to adapt to the menu offered.',
          },
        ],
      },
    ],
  },
  {
    id: 'section-9',
    number: '09',
    title: 'Travel reimbursement',
    points: [
      {
        code: '9.1',
        segments: [
          {
            text: 'Travel costs are reimbursed only from the city of your sending organisation to the venue.',
          },
        ],
      },
      {
        code: '9.2',
        segments: [
          {
            text: 'Only the essential and most economical fare is reimbursed (value, economy or second-class tickets).',
          },
        ],
      },
      {
        code: '9.3',
        segments: [
          { text: 'We do ' },
          { text: 'not', bold: true },
          { text: ' reimburse:' },
        ],
        bullets: [
          [{ text: 'urban transport within the same city' }],
          [{ text: 'taxi transfers' }],
          [{ text: 'flight changes and seat reservations' }],
          [{ text: 'business-class tickets' }],
          [{ text: 'travel insurance of any kind' }],
          [{ text: 'parking fees' }],
          [
            {
              text: 'journeys that start or end in a country other than your sending organisation’s country',
            },
          ],
        ],
      },
      {
        code: '9.4',
        segments: [
          {
            text: 'Only tickets from registered and authorised public transport companies are reimbursed.',
          },
        ],
      },
      {
        code: '9.5',
        segments: [
          {
            text: 'Car travel is reimbursed only when at least 3 participants share the car. The amount is calculated on the shortest and most economical standard route in the ',
          },
          {
            text: 'ViaMichelin',
            bold: true,
            externalHref: 'https://www.viamichelin.com/',
          },
          { text: ' route planner, at a fixed rate of 0.13 EUR per km per car.' },
        ],
      },
      {
        code: '9.6',
        segments: [
          {
            text: 'To be reimbursed, you are responsible for sending supporting documents that show the route, date and fare (an e-ticket, receipt or invoice) ',
          },
          { text: 'within 5 days', bold: true },
          { text: ' after the exchange ends.' },
        ],
      },
      {
        code: '9.7',
        segments: [
          {
            text: 'Documents must be PDFs. If a ticket is on a website, save or print it as a PDF. Screenshots and forwarded emails are not accepted. If there is no electronic version, give the original ticket, receipt or invoice to the coordinator. We recommend buying e-tickets whenever possible, as they are easier to handle.',
          },
        ],
      },
      {
        code: '9.8',
        segments: [
          {
            text: 'You must stay for the whole exchange and attend all sessions to be entitled to reimbursement.',
          },
        ],
      },
      {
        code: '9.9',
        segments: [
          {
            text: 'Reimbursements are paid in EUR by bank transfer to the bank account of the sending organisation or the group leader, who then pays each participant their share. For other currencies we use the official EU exchange rate (',
          },
          {
            text: 'InforEuro',
            bold: true,
            externalHref:
              'https://commission.europa.eu/funding-tenders/procedures-guidelines-tenders/information-contractors-and-beneficiaries/exchange-rate-inforeuro_en',
          },
          {
            text: ') for the month in which the funding contract with the National Agency was signed.',
          },
        ],
      },
      {
        code: '9.10',
        segments: [
          {
            text: 'Reimbursement is usually processed within one month after the exchange. In some cases, for example when we are waiting for further funding from the National Agency, it can take longer.',
          },
        ],
      },
    ],
  },
  {
    id: 'section-10',
    number: '10',
    title: 'Safety and protection',
    points: [
      {
        code: '10.1',
        segments: [
          {
            text: 'You are fully responsible for your belongings. The organisers accept no claims for theft, loss, damage, malfunction, etc. Do not bring valuables you don’t need for the exchange.',
          },
        ],
      },
      {
        code: '10.2',
        segments: [
          {
            text: 'The accommodation is booked exclusively for our exchange, so only participants and accommodation staff will be there. Rooms can be locked.',
          },
        ],
      },
      {
        code: '10.3',
        segments: [
          {
            text: 'Nobody may bring anything onto the premises that could endanger other participants (for example toxic or flammable materials, alcohol or weapons). The organisers take such items away and return them on the day of departure. If you refuse to hand them over, you will not be allowed onto the premises.',
          },
        ],
      },
      {
        code: '10.4',
        segments: [
          { text: 'Erasmus+ requires every participant to have a valid ' },
          { text: 'European Health Insurance Card', bold: true },
          { text: ' and valid ' },
          { text: 'travel insurance', bold: true },
          {
            text: ' for the whole activity, travel days included. The cost of the travel insurance counts as your co-funding of the exchange.',
          },
        ],
      },
    ],
  },
  {
    id: 'section-11',
    number: '11',
    title: 'Code of conduct',
    points: [
      {
        code: '11.1',
        segments: [
          {
            text: 'Alcohol and any mood-altering substances (drugs, stimulants, etc.) are strictly prohibited for the whole duration of the exchange.',
          },
        ],
      },
      {
        code: '11.2',
        segments: [
          {
            text: 'Smoking is allowed only in designated places away from others, and never during sessions.',
          },
        ],
      },
      {
        code: '11.3',
        segments: [
          {
            text: 'Offensive jokes, swearing and offending other people in any way are not welcome.',
          },
        ],
      },
      {
        code: '11.4',
        segments: [{ text: 'Sitting in open windows is strictly forbidden.' }],
      },
      {
        code: '11.5',
        segments: [
          {
            text: 'Take care of the accommodation and its surroundings. Avoid anything that could break chairs, tables, beds, doors, etc.',
          },
        ],
      },
      {
        code: '11.6',
        segments: [
          {
            text: 'Be careful that your actions do not hurt other participants, physically or emotionally, whether on purpose or by accident.',
          },
        ],
      },
      {
        code: '11.7',
        segments: [
          {
            text: 'Be respectful and kind, and always try to be the best version of yourself. Put in effort and energy, and you will be highly valued and respected.',
          },
        ],
      },
      {
        code: '11.8',
        segments: [
          {
            text: 'Treat others the way you want them to treat you. Be aware of your actions and make sure others feel comfortable around you.',
          },
        ],
      },
      {
        code: '11.9',
        segments: [
          {
            text: 'You must stay for the whole exchange and attend all sessions to be entitled to reimbursement.',
          },
        ],
      },
      {
        code: '11.10',
        segments: [
          {
            text: 'Be on time for every planned activity. If you are late, the organisers may count you as absent from that activity.',
          },
        ],
      },
      {
        code: '11.11',
        segments: [
          {
            text: 'Have fun, and share your experience with friends and family so that others also get the chance to join our future exchanges.',
          },
        ],
      },
      {
        code: '11.12',
        segments: [
          { text: 'Breaking the code of conduct. ', bold: true },
          {
            text: 'The first time, you get a warning. The second time, you will be asked to leave the exchange immediately and will not be considered for future projects. You then pay in full the travel costs so far and any extra travel costs of the early departure, and none of it is reimbursed.',
          },
        ],
      },
    ],
  },
  {
    id: 'section-12',
    number: '12',
    title: 'Final provisions',
    points: [
      {
        code: '12.1',
        segments: [
          {
            text: 'Under Erasmus+ rules, every participant (including group leaders, youth workers, teachers, etc.) commits to fill in the individual report that the European Commission sends by email, and any other evaluation questionnaire sent as a result of taking part in the project.',
          },
        ],
      },
      {
        code: '12.2',
        segments: [
          {
            text: 'Every participant fully consents to being photographed and filmed during the exchange, and to the photos and videos being used publicly by the beneficiary organisation, its partners, the National Agency and EACEA.',
          },
        ],
      },
      {
        code: '12.3',
        segments: [
          {
            text: 'Every participant commits to help promote and share the results of the project after returning home.',
          },
        ],
      },
      {
        code: '12.4',
        segments: [
          {
            text: 'Every participant fully consents to providing all personal data required for the Erasmus+ project, and to it being processed and stored in accordance with European Commission regulations. The data is stored and processed by the programme’s beneficiary organisations and the National Agency under Regulation (EU) 2016/679, the General Data Protection Regulation (GDPR). The National Agency stores and processes it according to Regulation (EU) 2018/1725 on the protection of natural persons with regard to the processing of personal data by the Union institutions, bodies, offices and agencies and on the free movement of such data.',
          },
        ],
      },
    ],
  },
];
