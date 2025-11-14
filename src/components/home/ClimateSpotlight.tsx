import { Leaf, Thermometer, Droplet, Wind } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export function ClimateSpotlight() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const experiments = [
    {
      icon: Thermometer,
      title: 'Temperature Analysis',
      description: 'Study global warming patterns and greenhouse gas effects'
    },
    {
      icon: Droplet,
      title: 'Water Quality Testing',
      description: 'Investigate pollution impacts on water ecosystems'
    },
    {
      icon: Wind,
      title: 'Air Quality Monitoring',
      description: 'Measure atmospheric changes and carbon footprint'
    },
    {
      icon: Leaf,
      title: 'Sustainable Solutions',
      description: 'Design eco-friendly innovations and renewable energy projects'
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-b from-slate-800 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.05)_0%,transparent_70%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-cyan-500/20 rounded-full text-cyan-400 text-sm font-semibold mb-4">
            Current Theme: 2024-2025
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Climate Change & Sustainability
          </h2>
          <p className="text-xl text-cyan-100 max-w-3xl mx-auto">
            All our programs integrate real-world climate science experiments and sustainable innovation projects
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiments.map((experiment, index) => {
            const Icon = experiment.icon;
            return (
              <div
                key={experiment.title}
                className={`relative p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-cyan-500/20 hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.2)] transition-all duration-300 transform ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="mb-4 inline-flex p-4 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20">
                  <Icon className="w-8 h-8 text-cyan-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{experiment.title}</h3>
                <p className="text-cyan-100/80 text-sm">{experiment.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block p-6 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/30">
            <p className="text-cyan-100 text-lg mb-4">
              <span className="font-bold text-white">All services</span> include climate-focused experiments, from virtual labs to physical projects
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <span className="px-4 py-2 bg-cyan-500/20 rounded-lg text-cyan-300 text-sm">Virtual Simulations</span>
              <span className="px-4 py-2 bg-cyan-500/20 rounded-lg text-cyan-300 text-sm">Hands-on Experiments</span>
              <span className="px-4 py-2 bg-cyan-500/20 rounded-lg text-cyan-300 text-sm">Science Fair Projects</span>
              <span className="px-4 py-2 bg-cyan-500/20 rounded-lg text-cyan-300 text-sm">Research Papers</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
