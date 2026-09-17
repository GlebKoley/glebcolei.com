'use client';

import { ReactNode } from 'react';

import { MAINTENANCE_CONTACTS, MAINTENANCE_COPY, MAINTENANCE_EMAIL } from '@/lib/components/Maintenance/content';
import { CalendarIcon, GitHubIcon, MailIcon, TelegramIcon } from '@/lib/components/Maintenance/icons';
import useLogic from '@/lib/components/Maintenance/logic/useLogic';

const CONTACT_ICONS: Record<(typeof MAINTENANCE_CONTACTS)[number]['icon'], ReactNode> = {
   github: <GitHubIcon />,
   calendar: <CalendarIcon />,
   telegram: <TelegramIcon />,
};

const { title, copied, copyHint, description } = MAINTENANCE_COPY;

const Maintenance = () => {
   const { isCopied, canvasRef, copyEmail } = useLogic();

   return (
      <main className="bg-mainBlack relative h-dvh w-full overflow-hidden">
         <canvas ref={canvasRef} aria-hidden={true} className="absolute inset-0 h-full w-full" />

         <div className="global-padding-values relative z-10 flex h-full flex-col items-center justify-center gap-4 text-center">
            <h1 className="tablet:text-[56px] text-[26px] leading-tight font-light tracking-[-0.03em] text-white">
               {title}
            </h1>

            <p className="description-22 tablet:max-w-[52ch] max-w-[36ch] text-center">{description}</p>

            <div className="mt-0.5 flex gap-1.5">
               <i className="dots bg-mainPurple animate-dot-rise" />
               <i className="dots bg-lightPurple animate-dot-rise [animation-delay:0.18s]" />
               <i className="dots bg-lightGreen animate-dot-rise [animation-delay:0.36s]" />
            </div>

            <div className="tablet:gap-x-6 mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
               <span className="relative">
                  <button
                     type="button"
                     title={copyHint}
                     onClick={() => copyEmail(MAINTENANCE_EMAIL)}
                     className="text-mainGray hover:text-lightPurple group flex items-center gap-1.5 text-[12px] tracking-[0.07em] transition-colors duration-300"
                  >
                     <MailIcon />
                     {MAINTENANCE_EMAIL}
                     <img
                        alt=""
                        width={11}
                        height={11}
                        src="/copy-icon.svg"
                        className="opacity-0 transition-opacity duration-300 group-hover:opacity-70"
                     />
                  </button>

                  <span
                     aria-live="polite"
                     className={`bg-mainPurple/50 absolute top-full left-1/2 z-10 mt-1 -translate-x-1/2 rounded-md px-1.5 py-1 text-[11px] font-medium whitespace-nowrap text-white shadow-lg transition-all duration-150 ease-out ${
                        isCopied ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-1 opacity-0'
                     }`}
                  >
                     {isCopied && <span className="animate-fadeIn block">{copied}</span>}
                  </span>
               </span>

               {MAINTENANCE_CONTACTS.map(({ href, icon, label }) => (
                  <a
                     key={href}
                     href={href}
                     target="_blank"
                     rel="noopener noreferrer"
                     className="text-mainGray hover:text-lightPurple flex items-center gap-1.5 text-[12px] tracking-[0.07em] transition-colors duration-300"
                  >
                     {CONTACT_ICONS[icon]}
                     {label}
                  </a>
               ))}
            </div>
         </div>
      </main>
   );
};

export default Maintenance;
