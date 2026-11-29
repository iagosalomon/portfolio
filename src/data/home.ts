// Home page copy, from docs/base-content.md. Strings starting with "TODO:" render as visible placeholders.
export const home = {
  hero: {
    label: 'product + ai implementation',
    headline: 'I connect business problems, people and tools, including AI, into systems that work.',
    subline:
      "Sole technology lead at Sheni's Auto-Trend, a family-owned European car specialist in Calgary since 1987. Before that, four years building iOS apps for Itaú Unibanco and Johnson & Johnson.",
  },
  featured: [
    {
      metric: '22 → 42',
      label: 'eurofest / 5 days',
      title: 'Saving Eurofest',
      oneLiner:
        'Registrations were stuck three weeks out. The data pointed to one design choice, and a one-day rebuild nearly doubled sign-ups.',
      href: '/work/eurofest',
    },
    {
      metric: '2–4h → 25m',
      label: 'ai agents / weekly',
      title: 'AI agents for a one-person tech team',
      oneLiner: 'Claude agents do the recurring checks and drafts, and every decision stays with me.',
    },
    {
      metric: '65 → 100',
      label: 'seo score / site rebuild',
      title: 'From ranking well to converting well',
      oneLiner: 'A new website, then data showing customers were converting somewhere else entirely.',
    },
  ],
  more: [
    {
      title: 'A front door for a shop where requests got lost',
      oneLiner: 'Discovery with every role, an intake system and a working proof of concept, now on hold',
      tag: 'discovery / automation',
    },
    {
      title: 'Moving a 1987 business to the cloud',
      oneLiner: 'Paperless, Microsoft 365, last server retired June 2026, hardened without disruption',
      tag: 'it / security',
    },
    {
      title: 'Find your Tune',
      oneLiner: 'A tuning configurator: make, model, year and engine to stage and price',
      tag: 'ux / configurator',
    },
    {
      title: 'Out-of-province inspections, automated',
      oneLiner: 'Turning a government PDF into a workflow the shop system can feed',
      tag: 'automation / in progress',
    },
    {
      title: 'How this site was built',
      oneLiner: 'A human-in-the-loop AI delivery pipeline',
      tag: 'ai / claude code',
      href: '/build',
    },
  ],
  story: {
    steps: [
      { when: '2019 to 2020', what: 'Apple Developer Academy' },
      { when: '2020 to 2022', what: 'Itaú Unibanco: iOS, business banking app, led an SDK migration across teams' },
      { when: '2022 to 2024', what: 'CI&T at Johnson & Johnson: production iOS apps, point of contact across time zones' },
      { when: '2024 to now', what: "Sheni's Auto-Trend: everything tech, from IT to product" },
    ],
    closing: 'The missing piece in my engineering years was product impact. Now that\'s the whole job.',
  },
  contactTodo: 'TODO: switch email to hello@iagosalomon.com at launch',
};
