import { CarbonatedAperture } from '@/components/CarbonatedAperture';
import { HeritageScroll } from '@/components/HeritageScroll';
import { TogethernessGrid } from '@/components/TogethernessGrid';
import { RefreshmentWave } from '@/components/RefreshmentWave';

const Index = () => {
  return (
    <main className="w-full">
      <CarbonatedAperture />
      <HeritageScroll />
      <TogethernessGrid />
      <RefreshmentWave />

      <footer className="bg-foreground text-background py-12 text-center font-serif">
        <p className="opacity-50 text-sm">
          © 2024 The Coca-Cola Company. All rights reserved.
        </p>
        <div className="mt-4 flex justify-center gap-6 text-sm opacity-70">
          <a href="#" className="hover:text-primary transition-colors">
            Privacy
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            Terms
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            Contact
          </a>
        </div>
      </footer>
    </main>
  );
};

export default Index;
