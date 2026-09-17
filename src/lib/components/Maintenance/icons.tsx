const iconProps = {
   width: 14,
   height: 14,
   fill: 'none',
   'aria-hidden': true,
   viewBox: '0 0 24 24',
   className: 'shrink-0',
};

export const MailIcon = () => (
   <svg {...iconProps} strokeWidth="1.7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2.5" y="4.5" rx="2.5" width="19" height="15" />
      <path d="m3.5 6.5 7.2 5.4a2 2 0 0 0 2.6 0l7.2-5.4" />
   </svg>
);

export const GitHubIcon = () => (
   <svg {...iconProps} fill="currentColor" viewBox="0 0 16 16">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.4 7.4 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
   </svg>
);

export const TelegramIcon = () => (
   <svg {...iconProps} fill="currentColor" viewBox="0 0 24 24">
      <path d="M21.9 4.3 18.6 19.8c-.25 1.1-.9 1.37-1.82.85l-5.03-3.71-2.43 2.34c-.27.27-.5.5-1.02.5l.36-5.13 9.33-8.43c.4-.36-.09-.56-.63-.2L5.83 13.28.86 11.73c-1.08-.34-1.1-1.08.23-1.6l19.4-7.48c.9-.33 1.69.2 1.4 1.65" />
   </svg>
);

export const CalendarIcon = () => (
   <svg {...iconProps} strokeWidth="1.7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" rx="2.5" width="18" height="16" />
      <path d="M3 9.5h18M8 3v3.5M16 3v3.5" />
   </svg>
);
