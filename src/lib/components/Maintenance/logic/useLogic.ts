'use client';

import { useEffect, useRef, useState } from 'react';

const STAR_AREA_PER_STAR = 5200;
const MAX_PIXEL_RATIO = 2;
const ACCENT_EVERY = 9;
const ACCENT_COLOR = '#c69aff';
const STAR_COLOR = '#ebebf5';

type Star = {
   x: number;
   y: number;
   radius: number;
   speed: number;
   phase: number;
   isAccent: boolean;
};

const useCopyEmail = () => {
   const copyTimeoutRef = useRef<NodeJS.Timeout>(null);
   const [isCopied, setIsCopied] = useState<boolean>(false);

   useEffect(() => () => clearTimeout(copyTimeoutRef.current ?? undefined), []);

   const copyEmail = (email: string) => {
      navigator.clipboard.writeText(email).then(
         () => {
            setIsCopied(true);
            clearTimeout(copyTimeoutRef.current ?? undefined);
            copyTimeoutRef.current = setTimeout(() => setIsCopied(false), 1600);
         },
         () => {
            window.location.href = `mailto:${email}`;
         },
      );
   };

   return { isCopied, copyEmail };
};

const useStarfield = () => {
   const canvasRef = useRef<HTMLCanvasElement>(null);

   useEffect(() => {
      const canvas = canvasRef.current;
      const context = canvas?.getContext('2d');

      if (!canvas || !context) return;

      let stars: Star[] = [];
      let width = 0;
      let height = 0;
      let frameId = 0;

      const draw = () => {
         context.clearRect(0, 0, width, height);

         stars.forEach((star) => {
            const opacity = 0.3 + Math.sin(star.phase) * 0.3;

            context.globalAlpha = star.isAccent ? opacity : opacity * 0.7;
            context.fillStyle = star.isAccent ? ACCENT_COLOR : STAR_COLOR;
            context.beginPath();
            context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            context.fill();
         });

         context.globalAlpha = 1;
      };

      const resize = () => {
         const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);

         width = window.innerWidth;
         height = window.innerHeight;
         canvas.width = width * ratio;
         canvas.height = height * ratio;
         context.setTransform(ratio, 0, 0, ratio, 0, 0);

         stars = Array.from({ length: Math.round((width * height) / STAR_AREA_PER_STAR) }, (_, index) => ({
            x: Math.random() * width,
            y: Math.random() * height,
            phase: Math.random() * Math.PI * 2,
            radius: Math.random() * 1.3 + 0.25,
            speed: Math.random() * 0.16 + 0.03,
            isAccent: index % ACCENT_EVERY === 0,
         }));
      };

      const animate = () => {
         stars.forEach((star) => {
            star.phase += 0.02;
            star.y -= star.speed;

            if (star.y < -2) {
               star.y = height + 2;
               star.x = Math.random() * width;
            }
         });

         draw();
         frameId = requestAnimationFrame(animate);
      };

      const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

      const stop = () => {
         cancelAnimationFrame(frameId);
         frameId = 0;
      };

      const start = () => {
         if (frameId || motionQuery.matches || document.hidden) return;

         frameId = requestAnimationFrame(animate);
      };

      let resizeFrameId = 0;

      const handleResize = () => {
         if (resizeFrameId) return;

         resizeFrameId = requestAnimationFrame(() => {
            resizeFrameId = 0;
            resize();
            if (!frameId) draw();
         });
      };

      const handleMotionChange = () => {
         if (motionQuery.matches) {
            stop();
            draw();
         } else start();
      };

      const handleVisibility = () => {
         if (document.hidden) stop();
         else start();
      };

      resize();
      draw();
      start();

      window.addEventListener('resize', handleResize);
      document.addEventListener('visibilitychange', handleVisibility);
      motionQuery.addEventListener('change', handleMotionChange);

      return () => {
         stop();
         cancelAnimationFrame(resizeFrameId);
         window.removeEventListener('resize', handleResize);
         document.removeEventListener('visibilitychange', handleVisibility);
         motionQuery.removeEventListener('change', handleMotionChange);
      };
   }, []);

   return canvasRef;
};

const useLogic = () => ({
   canvasRef: useStarfield(),
   ...useCopyEmail(),
});

export default useLogic;
