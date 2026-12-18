export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Stack' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Awards' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
] as const

export type SectionId = (typeof NAV_ITEMS)[number]['id']

export const TYPING_ROLES = ['IT Staff', '.NET Developer', 'Web Developer']

export const STATS = [
  { value: 5, label: 'Web projects built', decimals: 0 },
  { value: 7, label: 'Core technologies', decimals: 0 },
  { value: 2, label: 'Awards', decimals: 0 },
  { value: 3.3, label: 'GPA out of 4', decimals: 1 },
] as const

export const EXPERIENCES = [
  {
    period: 'Present',
    role: 'IT Staff',
    org: 'Mektec Vietnam',
    summary: 'Supporting IT operations and keeping internal systems running smoothly.',
    active: true,
  },
  {
    period: '2023 – 2025',
    role: 'Military service',
    org: 'Electronic Warfare Brigade 84',
    summary:
      'Served in the army and was named Advanced Soldier (Chiến sĩ Tiên tiến) in the 2024 emulation movement.',
    active: false,
  },
  {
    period: '11/2021 – 05/2022',
    role: 'Programmer',
    org: 'ABCSoft Information System Solution and Development JSC',
    summary:
      'Worked as a programmer while finishing my degree, applying web development skills on real company projects.',
    active: false,
  },
  {
    period: '09/2018 – 07/2022',
    role: 'B.Sc. Software Engineering',
    org: 'Hung Yen University of Technology and Education',
    summary:
      'GPA 3.3/4. Studied object-oriented analysis and design, and built a project after each major subject.',
    active: false,
  },
] as const

export const TECH_MARQUEE = [
  'C#',
  'ASP.NET',
  'ASP.NET Core API',
  'Angular',
  'AngularJS',
  'PHP',
  'Laravel',
  'JavaScript',
  'HTML/CSS',
  'SQL Server',
  'MySQL',
] as const

export const STACK_GROUPS = [
  {
    title: 'Backend',
    description: 'Web APIs and server-side apps.',
    chips: ['C#', 'ASP.NET MVC', 'ASP.NET Core API', 'PHP', 'Laravel'],
  },
  {
    title: 'Frontend',
    description: 'Responsive interfaces for web apps.',
    chips: ['Angular', 'AngularJS', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    title: 'Database',
    description: 'Relational data design and queries.',
    chips: ['SQL Server', 'MySQL'],
  },
  {
    title: 'Foundations',
    description: 'How I approach software and teamwork.',
    chips: ['OOAD', 'Software design', 'Teamwork', 'Critical thinking'],
  },
] as const

export type ProjectItem = {
  title: string
  description: string
  chips: string[]
  href?: string
  live?: boolean
}

export const PROJECTS: ProjectItem[] = [
  {
    title: 'Bookstore website',
    description: 'Online bookstore with product browsing and ordering. Live demo available.',
    chips: ['PHP', 'Laravel', 'MySQL'],
    href: 'https://book-app-ncs.herokuapp.com',
    live: true,
  },
  {
    title: 'Hono household goods',
    description: 'Online store for household products with an API-driven backend.',
    chips: ['ASP.NET Core API', 'Angular', 'SQL Server'],
  },
  {
    title: 'Hung Yen Aptech center system',
    description: 'Management system for a training center.',
    chips: ['ASP.NET Core API', 'Angular', 'SQL Server'],
  },
  {
    title: 'FreshFood organic store',
    description: 'Website selling organic food, designed with object-oriented analysis.',
    chips: ['ASP.NET MVC', 'AngularJS', 'SQL Server'],
  },
  {
    title: 'Hanoi Food',
    description: 'Food website built with core front-end technologies.',
    chips: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Cò Con Vượt Tre',
    description:
      'Voice-powered reading game in Vietnamese, English and Chinese: read each word aloud correctly and solve puzzles to help the little stork hop over the bamboo. Live demo available.',
    chips: ['Web game', 'Voice input', 'VI · EN · 中文'],
    href: 'https://nguyencuson.github.io/ConCoVuotTre/',
    live: true,
  },
]

export const ACHIEVEMENTS = [
  {
    title: 'Scholarship',
    period: '2020 – 2021',
    description: '1st semester scholarship, academic year 2020 – 2021.',
    kind: 'scholarship' as const,
  },
  {
    title: 'Second prize, “Fun with IT”',
    period: '2021',
    description: 'Won with the SBTC team in the contest organized by the faculty.',
    kind: 'contest' as const,
  },
  {
    title: 'Advanced Soldier 2024',
    period: '2024',
    description:
      'Chiến sĩ Tiên tiến, awarded by Electronic Warfare Brigade 84 in the 2024 emulation movement.',
    kind: 'military' as const,
  },
]

export const CONTACT_INFO = {
  email: 'nguyencuson28102000@gmail.com',
  phoneDisplay: '(+84) 0963104800',
  phoneHref: 'tel:+840963104800',
  githubHandle: '@nguyencuson2000',
  githubHref: 'https://github.com/nguyencuson2000',
  facebookHandle: '/nguyencu.son.3',
  facebookHref: 'https://facebook.com/nguyencu.son.3',
  location: 'Hung Yen, Vietnam',
} as const
