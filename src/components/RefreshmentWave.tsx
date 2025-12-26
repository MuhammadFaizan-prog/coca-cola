import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function RefreshmentWave() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const waveRef1 = useRef<SVGPathElement>(null);
  const waveRef2 = useRef<SVGPathElement>(null);
  const bottleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(waveRef1.current, {
        x: -1000,
        duration: 20,
        repeat: -1,
        ease: 'linear',
      });

      gsap.to(waveRef2.current, {
        x: -800,
        duration: 15,
        repeat: -1,
        ease: 'linear',
      });

      gsap.fromTo(
        textRef.current,
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            end: 'center center',
            scrub: 1,
          },
        }
      );

      gsap.to(bottleRef.current, {
        y: -100,
        rotation: 10,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-primary overflow-hidden flex items-center justify-center"
    >
      <div className="absolute inset-0 w-[200%] h-full opacity-20 pointer-events-none">
        <svg
          className="absolute bottom-0 left-0 w-full h-full"
          preserveAspectRatio="none"
          viewBox="0 0 1200 120"
        >
          <path
            ref={waveRef1}
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            fill="hsl(var(--primary-foreground))"
            transform="scale(2, 4)"
          />
        </svg>
        <svg
          className="absolute bottom-[-50px] left-0 w-full h-full"
          preserveAspectRatio="none"
          viewBox="0 0 1200 120"
        >
          <path
            ref={waveRef2}
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            fill="hsl(var(--primary-foreground))"
            transform="scale(2.5, 3) translate(-100, 0)"
          />
        </svg>
      </div>

      <div className="relative z-10 text-center px-4">
        <div ref={textRef} className="flex flex-col items-center">
          <h2 className="text-primary-foreground font-script text-6xl md:text-8xl mb-6 drop-shadow-md">
            Taste the Feeling
          </h2>
          <p className="text-primary-foreground font-serif text-2xl md:text-4xl max-w-3xl leading-relaxed opacity-90">
            Ice cold. Perfectly sweet. <br />
            <span className="font-bold">Undeniably refreshing.</span>
          </p>

          <div className="mt-12 group">
            <button className="relative px-10 py-5 bg-primary-foreground text-primary rounded-full font-black text-lg tracking-widest uppercase overflow-hidden transition-transform hover:scale-105">
              <span className="relative z-10">Find a Coke</span>
              <div className="absolute inset-0 bg-foreground transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out" />
              <span className="absolute inset-0 flex items-center justify-center text-primary-foreground z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Find a Coke
              </span>
            </button>
          </div>
        </div>
      </div>

      <div
        ref={bottleRef}
        className="absolute -right-20 md:right-20 top-1/2 -translate-y-1/2 w-[300px] h-[800px] border-4 border-primary-foreground/20 rounded-full blur-[2px] pointer-events-none hidden lg:block"
        style={{
          borderRadius: '40% 40% 45% 45% / 80% 80% 20% 20%',
        }}
      />

      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-primary-foreground opacity-20 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 20 + 5}px`,
              height: `${Math.random() * 20 + 5}px`,
              animationDuration: `${Math.random() * 3 + 2}s`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>
    </section>
  );
}
