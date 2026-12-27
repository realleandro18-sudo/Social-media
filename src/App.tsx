/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Process } from './components/Process';
import { Services } from './components/Services';
import { Videos } from './components/Videos';
import { WorksCarousel } from './components/WorksCarousel';
import { WORKS_LIST, type WorkItem } from './data/portfolioData';

const ProjectModal = lazy(() =>
  import('./components/ProjectModal').then((module) => ({ default: module.ProjectModal }))
);

export default function App() {
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);

  const handleStepWork = (direction: -1 | 1) => {
    if (!selectedWork) return;
    const currentIndex = WORKS_LIST.findIndex((item) => item.id === selectedWork.id);
    if (currentIndex === -1) return;
    const nextIndex = (currentIndex + direction + WORKS_LIST.length) % WORKS_LIST.length;
    setSelectedWork(WORKS_LIST[nextIndex]);
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip">
      <Navbar />

      <main className="flex-1">
        <Hero />
        <About />
        <Education />
        <Services />
        <WorksCarousel onSelectWork={setSelectedWork} />
        <Videos />
        <Process />
        <Contact />
      </main>

      <Footer />

      {selectedWork && (
        <Suspense fallback={null}>
          <ProjectModal
            work={selectedWork}
            onClose={() => setSelectedWork(null)}
            onPrev={() => handleStepWork(-1)}
            onNext={() => handleStepWork(1)}
          />
        </Suspense>
      )}
    </div>
  );
}
