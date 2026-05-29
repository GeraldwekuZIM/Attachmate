insert into public.companies (id, name, industry, location, size, website, description)
values
  ('11111111-1111-1111-1111-111111111111', 'Econet Wireless Zimbabwe', 'Telecommunications', 'Harare', 'Enterprise', 'https://www.econet.co.zw', 'A leading telecommunications company investing in digital products, mobile money, and graduate talent pipelines.'),
  ('22222222-2222-2222-2222-222222222222', 'Liquid Intelligent Technologies', 'Technology Infrastructure', 'Harare', 'Enterprise', 'https://www.liquid.tech', 'Pan-African technology infrastructure provider with graduate-friendly teams across networks, cloud, and digital services.'),
  ('33333333-3333-3333-3333-333333333333', 'Old Mutual Zimbabwe', 'Financial Services', 'Harare', 'Enterprise', 'https://www.oldmutual.co.zw', 'Regional financial group offering technology, analytics, marketing, and operations exposure for graduate trainees.'),
  ('44444444-4444-4444-4444-444444444444', 'Seed Co', 'Agritech', 'Harare', 'Large', 'https://www.seedcogroup.com', 'Innovation-led agribusiness modernising operations, analytics, and digital platforms across Africa.'),
  ('55555555-5555-5555-5555-555555555555', 'Zimnat', 'Insurance', 'Bulawayo', 'Large', 'https://www.zimnat.co.zw', 'Insurance and financial wellness business investing in customer operations, tech, and graduate development.')
on conflict (id) do nothing;

insert into public.internship_listings (
  id,
  company_id,
  slug,
  title,
  location,
  country,
  mode,
  compensation,
  field,
  duration,
  deadline,
  posted_at,
  summary,
  description,
  requirements,
  preferred_qualifications,
  skills,
  application_url,
  target_graduation_years,
  featured
)
values
  (
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa1',
    '11111111-1111-1111-1111-111111111111',
    'software-development-intern-econet',
    'Software Development Intern',
    'Harare',
    'Zimbabwe',
    'Hybrid',
    'Paid',
    'Software Engineering',
    '6 months',
    '2026-05-08',
    '2026-04-15',
    'Join Econet''s product engineering squad to support internal tools, automation workflows, and student-facing digital products.',
    'You will work alongside product engineers and analysts to ship internal dashboards, improve API integrations, and contribute to frontend experiences that simplify operational work.',
    array[
      'Studying Computer Science, Software Engineering, Information Systems, or a related field',
      'Comfortable with JavaScript or TypeScript fundamentals',
      'Able to work on structured tasks and collaborate with mentors'
    ],
    array[
      'Experience building a small web or mobile project',
      'Understanding of Git and collaborative development workflows'
    ],
    array['TypeScript', 'React', 'APIs', 'Git', 'Problem solving'],
    'https://example.com/jobs/software-development-intern-econet',
    array[2026, 2027, 2028],
    true
  ),
  (
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa2',
    '33333333-3333-3333-3333-333333333333',
    'data-analyst-intern-old-mutual',
    'Data Analyst Intern',
    'Harare',
    'Zimbabwe',
    'Hybrid',
    'Paid',
    'Data & Analytics',
    '6 months',
    '2026-05-15',
    '2026-04-17',
    'Support analytics reporting, insight preparation, and dashboard updates for customer and operations teams.',
    'You will assist with cleaning data, preparing monthly reports, and identifying trends that inform decisions across the business.',
    array[
      'Studying Statistics, Data Science, Computer Science, Economics, or related disciplines',
      'Strong spreadsheet ability and comfort working with numbers'
    ],
    array[
      'Exposure to SQL, Power BI, or Python notebooks',
      'Good storytelling with data and structured written communication'
    ],
    array['SQL', 'Excel', 'Power BI', 'Analysis', 'Presentation'],
    'https://example.com/jobs/data-analyst-intern-old-mutual',
    array[2025, 2026, 2027],
    true
  ),
  (
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa3',
    '22222222-2222-2222-2222-222222222222',
    'cybersecurity-intern-liquid',
    'Cybersecurity Intern',
    'Harare',
    'Zimbabwe',
    'Hybrid',
    'Paid',
    'Cybersecurity',
    '6 months',
    '2026-05-11',
    '2026-04-18',
    'Rotate through security monitoring, awareness support, and incident triage in a modern infrastructure environment.',
    'This role introduces you to real-world security operations. You will support SOC analysts with escalations, awareness material, and operational checks.',
    array[
      'Studying Cybersecurity, Computer Science, Networking, or related fields',
      'Understanding of networking fundamentals and security concepts'
    ],
    array[
      'Lab experience with Linux or networking tools',
      'Interest in SIEM workflows and secure systems'
    ],
    array['Networking', 'Linux', 'Security fundamentals', 'Risk awareness'],
    'https://example.com/jobs/cybersecurity-intern-liquid',
    array[2026, 2027],
    true
  ),
  (
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa4',
    '44444444-4444-4444-4444-444444444444',
    'ui-ux-design-intern-seedco',
    'UI/UX Design Intern',
    'Harare',
    'Zimbabwe',
    'Hybrid',
    'Paid',
    'UI/UX Design',
    '4 months',
    '2026-05-13',
    '2026-04-13',
    'Support design research, low-fidelity prototyping, and internal product interface improvements.',
    'You will partner with product and operations teams to map user journeys, tidy interface flows, and prepare design assets for implementation.',
    array[
      'Studying Design, HCI, Computer Science, or related disciplines',
      'Basic portfolio or design samples available for review'
    ],
    array[
      'Figma familiarity and interest in design systems',
      'Ability to communicate design rationale clearly'
    ],
    array['Figma', 'Wireframing', 'Usability', 'Visual design'],
    'https://example.com/jobs/ui-ux-design-intern-seedco',
    array[2026, 2027, 2028],
    false
  ),
  (
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa5',
    '55555555-5555-5555-5555-555555555555',
    'marketing-social-media-intern-zimnat',
    'Marketing and Social Media Intern',
    'Bulawayo',
    'Zimbabwe',
    'Hybrid',
    'Paid',
    'Marketing',
    '3 months',
    '2026-05-20',
    '2026-04-14',
    'Help craft student-friendly campaigns, manage social content calendars, and report on campaign performance.',
    'You will support the brand and digital team with social media scheduling, campaign coordination, and content performance reviews.',
    array[
      'Studying Marketing, Media, Communications, or Business-related fields',
      'Confident writing concise copy and planning content'
    ],
    array[
      'Portfolio of social media posts or design snippets',
      'Experience with Canva or Adobe Express'
    ],
    array['Content planning', 'Campaign reporting', 'Canva', 'Copywriting'],
    'https://example.com/jobs/marketing-social-media-intern-zimnat',
    array[2026, 2027, 2028],
    false
  )
on conflict (id) do nothing;
