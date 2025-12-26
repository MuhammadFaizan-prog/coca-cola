import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  {
    year: '1886',
    title: 'The Beginning',
    description:
      "Dr. John Pemberton serves the first glass of Coca-Cola at Jacobs' Pharmacy in Atlanta. A legend is born from curiosity and a secret formula.",
  },
  {
    year: '1915',
    title: 'The Contour Bottle',
    description:
      'The root glass company designs the iconic contour bottle, so distinct it could be recognized in the dark or broken on the ground.',
  },
  {
    year: '1971',
    title: 'Hilltop',
    description:
      'A message of peace and harmony resonates around the world. "I\'d like to buy the world a Coke" becomes an anthem for unity.',
  },
  {
    year: '2024',
    title: 'Real Magic',
    description:
      'Celebrating the magic of human connection. When we come together, the ordinary becomes extraordinary.',
  },
];

export function HeritageScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { height: '0%' },
        {
          height: '100%',
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top center',
            end: 'bottom center',
            scrub: 1,
          },
        }
      );

      itemsRef.current.forEach((item, index) => {
        if (!item) return;
        const direction = index % 2 === 0 ? -50 : 50;
        gsap.fromTo(
          item,
          {
            opacity: 0,
            x: direction,
            rotate: index % 2 === 0 ? -2 : 2,
          },
          {
            opacity: 1,
            x: 0,
            rotate: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 80%',
              end: 'top 50%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full py-32 bg-secondary overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="text-center mb-24">
          <h2 className="font-script text-primary text-5xl md:text-7xl mb-4">
            Timeless Taste
          </h2>
          <p className="font-serif text-muted-foreground text-xl max-w-2xl mx-auto italic">
            A journey through decades of refreshment and joy.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-border -translate-x-1/2" />

          <div
            ref={lineRef}
            className="absolute left-4 md:left-1/2 top-0 w-[2px] bg-primary -translate-x-1/2 origin-top"
          />

          <div className="space-y-24 md:space-y-32">
            {milestones.map((milestone, index) => (
              <div
                key={milestone.year}
                ref={(el) => (itemsRef.current[index] = el)}
                className={`flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-16 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-background border-4 border-primary z-10" />

                <div
                  className={`w-full md:w-[calc(50%-4rem)] pl-12 md:pl-0 ${
                    index % 2 === 0 ? 'md:text-right' : 'md:text-left'
                  }`}
                >
                  <span className="block text-primary font-bold text-6xl md:text-8xl opacity-20 mb-[-20px] md:mb-[-30px] select-none">
                    {milestone.year}
                  </span>
                  <h3 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4 relative z-10">
                    {milestone.title}
                  </h3>
                  <p className="text-lg text-muted-foreground font-serif leading-relaxed">
                    {milestone.description}
                  </p>
                </div>

                <div className="hidden md:block md:w-[calc(50%-4rem)]" />
              </div>
            ))}
          </div>
        </div>

        <div className="absolute top-10 right-10 opacity-10 rotate-12 pointer-events-none hidden lg:block">
          <div className="border-4 border-primary rounded-full w-48 h-48 flex items-center justify-center">
            <span className="text-primary font-bold text-xl uppercase tracking-widest">
              Est. 1886
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
