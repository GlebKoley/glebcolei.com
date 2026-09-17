import type { Metadata } from 'next';

export const MAINTENANCE_EMAIL = 'gleb.koley@gmail.com';

export const MAINTENANCE_METADATA: Metadata = {
   title: 'Gleb Colei — site updating',
   robots: { index: false, follow: false },
   description: 'The site is being updated and will be back shortly.',
};

export const MAINTENANCE_CONTACTS = [
   { icon: 'github', label: '@glebkoley', href: 'https://github.com/GlebKoley' },
   { icon: 'telegram', label: '@kogdatopridumau', href: 'https://t.me/kogdatopridumau' },
   { icon: 'calendar', label: 'cal.com/glebcolei', href: 'https://cal.com/glebcolei' },
] as const;

export const MAINTENANCE_COPY = {
   copyHint: 'Copy email',
   copied: 'Email copied!',
   title: 'Site is updating',
   description: 'The site is being updated and will be back shortly. Contacts below still work.',
};
