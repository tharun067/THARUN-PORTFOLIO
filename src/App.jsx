import { useCallback, useState } from "react";

import Certifications from "./components/Certifications";
import Contact, { CollaborationSection, Footer } from "./components/Contact";
import Hero from "./components/Hero";
import PortfolioNavigator from "./components/PortfolioNavigator";
import {
  AboutSection,
  ApproachSection,
  CapabilitiesSection,
  EducationSection,
  JourneySection,
} from "./components/ProfileSections";
import ProjectShowcase from "./components/ProjectShowcase";
import SiteHeader from "./components/SiteHeader";

const App = () => {
  const [navigatorOpen, setNavigatorOpen] = useState(false);
  const openNavigator = useCallback(() => setNavigatorOpen(true), []);
  const closeNavigator = useCallback(() => setNavigatorOpen(false), []);

  return (
    <div className="site-shell" id="top">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader onOpenNavigator={openNavigator} />
      <main id="main-content">
        <Hero />
        <AboutSection />
        <ProjectShowcase />
        <ApproachSection />
        <CapabilitiesSection />
        <JourneySection />
        <EducationSection />
        <Certifications />
        <CollaborationSection />
        <Contact />
      </main>
      <Footer />
      <button className="navigator-launcher" type="button" onClick={openNavigator}>
        <span className="launcher-mark" aria-hidden="true">↗</span>
        <span>Ask about my work</span>
      </button>
      <PortfolioNavigator open={navigatorOpen} onClose={closeNavigator} />
    </div>
  );
};

export default App;
