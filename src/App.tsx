/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { WorkflowSection } from './components/WorkflowSection';
import { ScreensShowcase } from './components/ScreensShowcase';
import { FeaturesSection } from './components/FeaturesSection';
import { PracticalExampleSection } from './components/PracticalExampleSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <WorkflowSection />
        <ScreensShowcase />
        <FeaturesSection />
        <PracticalExampleSection />
      </main>
      <Footer />
    </div>
  );
}
