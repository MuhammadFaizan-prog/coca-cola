import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function CarbonatedAperture() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bubblesRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const textRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const ctaRef = useRef<HTMLDivElement>(null);

  const addToTextRefs = (el: HTMLSpanElement | null) => {
    if (el && !textRefs.current.includes(el)) {
      textRefs.current.push(el);
    }
  };

  useEffect(() => {
    if (bubblesRef.current) {
      bubblesRef.current.innerHTML = '';
      for (let i = 0; i < 30; i++) {
        const b = document.createElement('div');
        b.className = 'absolute rounded-full bg-primary opacity-10 bottom-[-50px]';
        const size = Math.random() * 40 + 10;
        b.style.width = `${size}px`;
        b.style.height = `${size}px`;
        b.style.left = `${Math.random() * 100}%`;
        bubblesRef.current.appendChild(b);

        gsap.to(b, {
          y: -window.innerHeight - 100,
          duration: Math.random() * 5 + 3,
          repeat: -1,
          ease: 'none',
          delay: Math.random() * 5,
        });

        gsap.to(b, {
          x: '+=20',
          duration: 2,
          yoyo: true,
          repeat: -1,
          ease: 'sine.inOut',
        });
      }
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
        },
      });

      tl.to(
        overlayRef.current,
        {
          maskSize: '350vh',
          webkitMaskSize: '350vh',
          duration: 10,
          ease: 'power2.inOut',
        },
        0
      );

      tl.to(
        ctaRef.current,
        {
          opacity: 0,
          duration: 1,
        },
        0
      );

      textRefs.current.forEach((word, index) => {
        if (!word) return;
        tl.to(
          word,
          {
            y: 0,
            rotate: 0,
            opacity: 1,
            duration: 4,
            ease: 'back.out(1.2)',
          },
          1.5 + index * 0.5
        );
      });

      tl.to(
        overlayRef.current,
        {
          opacity: 0,
          duration: 2,
        },
        9
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[500vh] bg-background font-serif overflow-x-hidden"
    >
      <div className="fixed top-0 left-0 w-full h-screen flex items-center justify-center overflow-hidden">
        <div
          ref={bubblesRef}
          className="absolute w-full h-full z-[1] pointer-events-none"
        />

        <div className="relative z-[2] text-center text-primary flex flex-col items-center justify-center gap-[1vh] opacity-100 w-[90%] max-w-[800px]">
          <div className="block overflow-hidden py-[0.2em]">
            <span
              ref={addToTextRefs}
              className="inline-block text-[clamp(1.5rem,3vw,2.5rem)] font-light leading-[1.1] translate-y-[150px] opacity-0"
            >
              In every bottle
            </span>
          </div>

          <div className="block overflow-hidden py-[0.2em]">
            <span
              ref={addToTextRefs}
              className="inline-block text-[clamp(1.5rem,3vw,2.5rem)] font-light leading-[1.1] translate-y-[150px] opacity-0"
            >
              discover the undeniable
            </span>
          </div>

          <div className="block overflow-hidden py-[0.2em]">
            <span
              ref={addToTextRefs}
              className="block font-script text-[clamp(3rem,6vw,5rem)] my-[10px] translate-y-[200px] rotate-[5deg]"
            >
              Real Magic
            </span>
          </div>

          <div className="block overflow-hidden py-[0.2em]">
            <span
              ref={addToTextRefs}
              className="inline-block text-[clamp(1.5rem,3vw,2.5rem)] font-light leading-[1.1] translate-y-[150px] opacity-0"
            >
              of sharing pure refreshment
            </span>
          </div>

          <div className="block overflow-hidden py-[0.2em]">
            <span
              ref={addToTextRefs}
              className="inline-block text-[clamp(1.5rem,3vw,2.5rem)] font-light leading-[1.1] translate-y-[150px] opacity-0"
            >
              that brings us
            </span>
          </div>

          <div className="block overflow-hidden py-[0.2em]">
            <span
              ref={addToTextRefs}
              className="block text-[clamp(4rem,12vw,10rem)] font-black uppercase tracking-[-0.05em] leading-[0.8]"
            >
              TOGETHER
            </span>
          </div>
        </div>

        <div
          ref={overlayRef}
          className="absolute top-0 left-0 w-full h-full bg-primary z-[10] flex items-center justify-center"
          style={{
            maskImage: `url('data:image/svg+xml;utf8,<svg viewBox="0 0 100 240" xmlns="http://www.w3.org/2000/svg"><path d="M32.5,0 C32.5,0 32.5,10 32.5,15 C32.5,25 20,30 20,50 C20,70 30,85 30,100 C30,150 15,180 15,220 C15,235 20,240 50,240 C80,240 85,235 85,220 C85,180 70,150 70,100 C70,85 80,70 80,50 C80,30 67.5,25 67.5,15 C67.5,10 67.5,0 67.5,0 L32.5,0 Z" /></svg>')`,
            maskRepeat: 'no-repeat',
            maskPosition: 'center',
            maskSize: '15vh',
            WebkitMaskImage: `url('data:image/svg+xml;utf8,<svg viewBox="0 0 100 240" xmlns="http://www.w3.org/2000/svg"><path d="M32.5,0 C32.5,0 32.5,10 32.5,15 C32.5,25 20,30 20,50 C20,70 30,85 30,100 C30,150 15,180 15,220 C15,235 20,240 50,240 C80,240 85,235 85,220 C85,180 70,150 70,100 C70,85 80,70 80,50 C80,30 67.5,25 67.5,15 C67.5,10 67.5,0 67.5,0 L32.5,0 Z" /></svg>')`,
            WebkitMaskRepeat: 'no-repeat',
            WebkitMaskPosition: 'center',
            WebkitMaskSize: '15vh',
          }}
        />

        <div
          ref={ctaRef}
          className="absolute bottom-[50px] left-1/2 -translate-x-1/2 text-primary-foreground z-[11] text-sm tracking-[2px] uppercase font-sans font-semibold animate-bounce-subtle"
        >
          Open Happiness
        </div>
      </div>
    </div>
  );
}
