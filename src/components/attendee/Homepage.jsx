'use client';
import React from 'react';
import { ShieldCheck, Cpu, Feather } from 'lucide-react';
import { Header } from '../shared/Header';
import { PrimaryButton } from '../shared/PrimaryButton';
import { SecondaryButton } from '../shared/SecondaryButton';
import { useAppContext } from '@/context/AppContext';

const HeroSection = () => (
    <div className="relative h-screen flex items-center justify-center text-center bg-black">
        <div className="absolute inset-0 bg-cover bg-center opacity-40" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?q=80&w=2070&auto=format&fit=crop')" }}></div>
        <div className="relative z-5 text-white px-4">
            <h1 style={{ fontFamily: "'Playfair Display', serif" }} className="text-7xl md:text-8xl lg:text-9xl font-bold mb-4 shadow-xl">Evently</h1>
            <p className="text-lg md:text-xl text-gray-300">The future of event management.</p>
        </div>
    </div>
);

const FeaturesSection = () => {
  const features = [
      { icon: ShieldCheck, title: 'Secure', description: 'Blockchain-backed transparency and anti-fraud measures.', colorClass: 'text-blue-400' },
      { icon: Cpu, title: 'Smart', description: 'Automated ticketing and streamlined operations.', colorClass: 'text-green-400' },
      { icon: Feather, title: 'Simple', description: 'An intuitive UI for organizers and participants.', colorClass: 'text-purple-400' }
  ];
  return (
      <section className="bg-black py-20 sm:py-24 lg:py-32">
          <div className="container mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 text-center text-white">
                  {features.map((feature, index) => (
                      <div key={index} className="flex flex-col items-center">
                          <div className={`p-4 rounded-full bg-gray-800/50 mb-4 inline-flex`}>
                              <feature.icon className={`w-8 h-8 ${feature.colorClass}`} />
                          </div>
                          <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                          <p className="text-gray-400 max-w-xs">{feature.description}</p>
                      </div>
                  ))}
              </div>
          </div>
      </section>
  );
};

const CTASection = () => {
    const { navigateTo, PAGES } = useAppContext();
    return (
        <section className="bg-gray-900 py-20 sm:py-24 lg:py-32">
            <div className="container mx-auto px-4 text-center text-white">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Revolutionize Your Events?</h2>
                <p className="text-gray-400 max-w-2xl mx-auto mb-10">Join the Evently platform today and step into the future of event management. A seamless experience awaits.</p>
                <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                    <PrimaryButton onClick={() => navigateTo(PAGES.ADMIN_LOGIN)}>Become an Organizer</PrimaryButton>
                    <SecondaryButton onClick={() => navigateTo(PAGES.DISCOVER)}>Explore Events</SecondaryButton>
                </div>
            </div>
        </section>
    );
};

export const Homepage = () => (
    <>
        <Header />
        <main>
            <HeroSection />
            <FeaturesSection />
            <CTASection />
        </main>
    </>
);