import { Monitor, Award, Beaker, Lightbulb, Trophy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const stages = [
  {
    title: 'Free Virtual Lab',
    icon: Monitor,
    description: 'Start with our free virtual lab simulations to explore science at your own pace'
  },
  {
    title: 'Earn Certificates',
    icon: Award,
    description: 'Complete experiments and earn industry-recognized certificates'
  },
  {
    title: 'Physical Lab Access',
    icon: Beaker,
    description: 'Graduate to hands-on experience in our state-of-the-art facilities'
  },
  {
    title: 'Build Projects',
    icon: Lightbulb,
    description: 'Apply your knowledge to create innovative science projects'
  },
  {
    title: 'Win Science Fairs',
    icon: Trophy,
    description: 'Compete and excel at regional, national, and international competitions'
  }
];

export function HowItWorks() {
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

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Your Learning Journey
          </h2>
          <p className="text-xl text-cyan-100 max-w-2xl mx-auto">
            From beginner to champion - follow the path to STEM excellence
          </p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500/20 via-cyan-500 to-cyan-500/20 -translate-y-1/2" />

          <div className="grid md:grid-cols-5 gap-8 md:gap-4 relative">
            {stages.map((stage, index) => {
              const Icon = stage.icon;
              return (
                <div
                  key={stage.title}
                  className={`relative transform transition-all duration-700 ${
                    isVisible
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-10 opacity-0'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="relative mb-4">
                      <div className="absolute inset-0 bg-cyan-500 rounded-full blur-xl opacity-30 animate-pulse" />
                      <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300">
                        <Icon className="w-10 h-10 text-white" />
                      </div>
                    </div>

                    <div className="w-8 h-8 rounded-full bg-slate-700 border-4 border-cyan-500 flex items-center justify-center mb-4 hidden md:flex">
                      <span className="text-cyan-400 font-bold text-sm">{index + 1}</span>
                    </div>

                    <h3 className="text-lg font-bold text-white mb-2">{stage.title}</h3>
                    <p className="text-cyan-100/70 text-sm leading-relaxed">{stage.description}</p>
                  </div>

                  {index < stages.length - 1 && (
                    <div className="md:hidden flex justify-center my-6">
                      <div className="w-1 h-12 bg-gradient-to-b from-cyan-500 to-cyan-500/20" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 text-center">
          <button
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-lg font-semibold rounded-full hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] hover:scale-105 transform transition-all duration-300"
          >
            Start Your Journey Today
          </button>
        </div>
      </div>
    </section>
  );
}
