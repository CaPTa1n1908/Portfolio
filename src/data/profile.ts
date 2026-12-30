/** Language-neutral facts. All prose lives in src/i18n/. */
export const profile = {
  email: 'truongdev.work@gmail.com',
  cv: '/Chau-Phi-Truong-CV.pdf',
  cvPages: ['/images/cv-page-1.png', '/images/cv-page-2.png'],
  roles: ['Software Engineer', 'Full-stack Developer', 'Frontend Developer', 'React Engineer'],
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/truongdevv/' },
    { label: 'GitHub', href: 'https://github.com/CaPTa1n1908' },
    { label: 'Facebook', href: 'https://www.facebook.com/truong.phi.7315720' },
  ],
};

export const factValues = [
  { value: 5, suffix: '' },
  { value: 33, suffix: '+' },
  { value: 3, suffix: '' },
];

export const sectionIds = ['about', 'projects', 'skills', 'experience', 'cv', 'contact'] as const;
