import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import momentSharingLaugh from '@/assets/moment-sharing-laugh.jpg';
import momentSummerVibes from '@/assets/moment-summer-vibes.jpg';
import momentFamilyDinner from '@/assets/moment-family-dinner.jpg';
import momentMovieNight from '@/assets/moment-movie-night.jpg';
import momentRoadTrip from '@/assets/moment-road-trip.jpg';
import momentFirstDate from '@/assets/moment-first-date.jpg';

gsap.registerPlugin(ScrollTrigger);

const moments = [
  { id: 1, image: momentSharingLaugh, caption: 'Sharing a laugh', size: 'large' },
  { id: 2, image: momentSummerVibes, caption: 'Summer vibes', size: 'small' },
  { id: 3, image: momentFamilyDinner, caption: 'Family dinner', size: 'medium' },
  { id: 4, image: momentMovieNight, caption: 'Movie night', size: 'medium' },
  { id: 5, image: momentRoadTrip, caption: 'Road trip', size: 'large' },
  { id: 6, image: momentFirstDate, caption: 'First date', size: 'small' },
];

export function TogethernessGrid() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(gridRef.current, {
        y: -100,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      cardsRef.current.forEach((card) => {
        if (!card) return;
        const speed = 1 + Math.random() * 0.5;
        const yOffset = Math.random() * 100 - 50;

        gsap.fromTo(
          card,
          { y: yOffset },
          {
            y: -yOffset * speed,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.5,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-32 bg-background overflow-hidden min-h-screen flex flex-col items-center justify-center"
    >
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[5%] text-primary opacity-[0.03] text-[20vw] font-black leading-none">
          SHARE
        </div>
        <div className="absolute bottom-[10%] right-[5%] text-primary opacity-[0.03] text-[20vw] font-black leading-none">
          JOY
        </div>
      </div>

      <div className="relative z-10 text-center mb-20 px-4">
        <h2 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">
          Moments of{' '}
          <span className="text-primary font-script block md:inline md:ml-4 text-6xl md:text-7xl">
            Togetherness
          </span>
        </h2>
        <p className="text-xl text-muted-foreground max-w-xl mx-auto">
          Every bottle tells a story. Here are yours.
        </p>
      </div>

      <div
        ref={gridRef}
        className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 auto-rows-[300px]">
          {moments.map((moment, index) => (
            <div
              key={moment.id}
              ref={(el) => (cardsRef.current[index] = el)}
              className={`group relative bg-card p-3 shadow-xl transition-all duration-500 hover:z-20 hover:scale-105 hover:shadow-2xl hover:-rotate-1 cursor-pointer
                ${moment.size === 'large' ? 'md:row-span-2' : ''}
                ${index % 2 === 0 ? 'rotate-1' : '-rotate-1'}
              `}
            >
              <div className="w-full h-full overflow-hidden relative">
                <img
                  src={moment.image}
                  alt={moment.caption}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-primary-foreground font-script text-3xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    {moment.caption}
                  </span>
                </div>
              </div>

              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-8 bg-background/40 backdrop-blur-sm shadow-sm rotate-[-2deg] z-10" />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-24 text-center">
        <button className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-bold tracking-wider hover:bg-foreground transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
          SHARE YOUR STORY
        </button>
      </div>
    </section>
  );
}
