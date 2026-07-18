/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import { Toaster } from 'sonner';

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ScrollProgress } from './components/ScrollProgress';
import { ScrollTop } from './components/ScrollTop';
import { profileData } from './data';

export default function App() {
  return (
    <HelmetProvider>
      <Helmet>
        <title>{profileData.name} - Portfolio</title>
        <meta name="description" content={profileData.bio} />
        <meta property="og:title" content={`${profileData.name} - Portfolio`} />
        <meta property="og:description" content={profileData.bio} />
        <meta property="og:type" content="website" />
      </Helmet>
      
      <div className="min-h-screen flex flex-col font-sans">
        <ScrollProgress />
        <Navbar />
        
        <main className="flex-grow">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Contact />
        </main>
        
        <Footer />
        <ScrollTop />
        <Toaster position="bottom-right" richColors />
      </div>
    </HelmetProvider>
  );
}

