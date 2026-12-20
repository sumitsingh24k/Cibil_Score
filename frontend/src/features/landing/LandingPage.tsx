import { Footer } from '../../components/layout/Footer';
import { Navbar } from '../../components/layout/Navbar';
import { DemoProfilesSection } from './DemoProfilesSection';
import { HeroSection } from './HeroSection';
import { HowItWorksSection } from './HowItWorksSection';
import { TrustSection } from './TrustSection';
export function LandingPage() { return <main className="min-h-screen overflow-hidden bg-ink text-white selection:bg-lime selection:text-ink"><div className="grid-lines pointer-events-none" /><Navbar /><HeroSection /><HowItWorksSection /><DemoProfilesSection /><TrustSection /><Footer /></main>; }
