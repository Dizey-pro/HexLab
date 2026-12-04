import {ContactFooter} from './components/ContactFooter';
import {ExperienceProcessSection} from './components/ExperienceProcessSection';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {ProjectsSection} from './components/ProjectsSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#F4F1EC]">
      <Header />
      <main>
        <Hero />
        <ProjectsSection />
        <ExperienceProcessSection />
      </main>
      <ContactFooter />
    </div>
  );
}
