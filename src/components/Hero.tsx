import { Beaker, Microscope, Atom, ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';

export function Hero() {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5
    }));
    setParticles(newParticles);
  }, []);

  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToVirtualLab = () => {
    const virtualLabCard = document.querySelector('[data-service-id="virtual-lab-access"]');
    virtualLabCard?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-900 dark:from-slate-900 dark:via-blue-900 dark:to-cyan-900 from-blue-50 via-cyan-50 to-blue-100">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute w-1 h-1 bg-cyan-400 rounded-full opacity-50 animate-float"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${3 + Math.random() * 2}s`
          }}
        />
      ))}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.1)_0%,transparent_100%)]" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex justify-center gap-8 mb-12 animate-float">
          <div className="transform hover:scale-110 transition-transform duration-300">
            <Beaker className="w-16 h-16 sm:w-20 sm:h-20 text-cyan-400 drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]" strokeWidth={1.5} />
          </div>
          <div className="transform hover:scale-110 transition-transform duration-300" style={{ animationDelay: '0.3s' }}>
            <Microscope className="w-16 h-16 sm:w-20 sm:h-20 text-cyan-400 drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]" strokeWidth={1.5} />
          </div>
          <div className="transform hover:scale-110 transition-transform duration-300" style={{ animationDelay: '0.6s' }}>
            <Atom className="w-16 h-16 sm:w-20 sm:h-20 text-cyan-400 drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]" strokeWidth={1.5} />
          </div>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white dark:text-white text-slate-900 mb-6 animate-fadeIn">
          Your Complete STEM
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 dark:from-cyan-400 dark:to-blue-400 from-cyan-600 to-blue-600 mt-2">
            Education Partner
          </span>
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-cyan-100 dark:text-cyan-100 text-slate-700 mb-12 max-w-3xl mx-auto animate-fadeIn" style={{ animationDelay: '0.2s' }}>
          From Virtual Labs to Physical Experiments - Science in Motion
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fadeIn" style={{ animationDelay: '0.4s' }}>
          <button
            onClick={scrollToServices}
            className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-lg font-semibold rounded-full hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] hover:scale-105 transform transition-all duration-300"
          >
            Explore Our Services
          </button>

          <div className="flex gap-4">
            <button
              onClick={scrollToVirtualLab}
              className="px-6 py-4 bg-white/10 dark:bg-white/10 bg-cyan-100/80 backdrop-blur-sm text-white dark:text-white text-slate-900 text-lg font-semibold rounded-full border-2 border-cyan-400 dark:border-cyan-400 border-cyan-600 hover:bg-cyan-400/20 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transform transition-all duration-300"
            >
              Try Free Virtual Lab
            </button>
            <button
              onClick={scrollToContact}
              className="px-6 py-4 bg-white/10 dark:bg-white/10 bg-cyan-100/80 backdrop-blur-sm text-white dark:text-white text-slate-900 text-lg font-semibold rounded-full border-2 border-cyan-400 dark:border-cyan-400 border-cyan-600 hover:bg-cyan-400/20 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transform transition-all duration-300"
            >
              Partner with Us
            </button>
          </div>
        </div>

        <div className="mt-16 animate-bounce">
          <ChevronDown className="w-8 h-8 text-cyan-400 mx-auto cursor-pointer" onClick={scrollToServices} />
        </div>
      </div>
    </section>
  );
}
