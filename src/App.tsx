import { HeroSection } from './components/HeroSection';
import { IntroSection } from './components/IntroSection';
import { WorkSection } from './components/WorkSection';
import { ClientsSection } from './components/ClientsSection';
import { BlogSection } from './components/BlogSection';
import { TeamSection } from './components/TeamSection';
import { FooterSection } from './components/FooterSection';

export function App() {
  return (
    <div className="min-h-screen w-full bg-white text-[#05051e]">
      <HeroSection />
      <main>
        <div className="mt-[160px] px-4 xl:px-0">
          <IntroSection />
        </div>
        <div className="mt-[160px] px-4 xl:px-0">
          <WorkSection />
        </div>
        <div className="mt-[80px]">
          <ClientsSection />
        </div>
        <div className="mt-[160px] px-4 xl:px-0">
          <BlogSection />
        </div>
        <div className="mt-[180px]">
          <TeamSection />
        </div>
      </main>
      <div className="mt-[180px]">
        <FooterSection />
      </div>
    </div>
  );
}

export default App;
