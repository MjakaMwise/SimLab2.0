import { Target, Telescope } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export function MissionVision() {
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
    <section ref={sectionRef} className="py-20 bg-slate-900 dark:bg-slate-900 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div
            className={`transform transition-all duration-700 ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'
            }`}
          >
            <div className="relative p-8 rounded-2xl bg-white/5 dark:bg-white/5 bg-white backdrop-blur-sm border border-cyan-500/30 dark:border-cyan-500/30 border-gray-200 hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.2)] dark:hover:shadow-[0_0_30px_rgba(6,182,212,0.2)] hover:shadow-lg transition-all duration-300 h-full">
              <div className="absolute -top-6 left-8">
                <div className="p-4 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl shadow-lg">
                  <Target className="w-8 h-8 text-white" />
                </div>
              </div>

              <div className="mt-8">
                <h3 className="text-3xl font-bold text-white dark:text-white text-slate-900 mb-4">Our Mission</h3>
                <p className="text-cyan-100 dark:text-cyan-100 text-slate-700 text-lg leading-relaxed">
                  Empowering Students through Science, Innovation, and Creativity for a Sustainable Future
                </p>
              </div>
            </div>
          </div>

          <div
            className={`transform transition-all duration-700 delay-150 ${
              isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'
            }`}
          >
            <div className="relative p-8 rounded-2xl bg-white/5 dark:bg-white/5 bg-white backdrop-blur-sm border border-cyan-500/30 dark:border-cyan-500/30 border-gray-200 hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.2)] dark:hover:shadow-[0_0_30px_rgba(6,182,212,0.2)] hover:shadow-lg transition-all duration-300 h-full">
              <div className="absolute -top-6 left-8">
                <div className="p-4 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-lg">
                  <Telescope className="w-8 h-8 text-white" />
                </div>
              </div>

              <div className="mt-8">
                <h3 className="text-3xl font-bold text-white dark:text-white text-slate-900 mb-4">Our Vision</h3>
                <p className="text-cyan-100 dark:text-cyan-100 text-slate-700 text-lg leading-relaxed">
                  To be the leading provider of innovative STEM education solutions in Kenya, bridging the gap between traditional learning and modern scientific exploration while fostering the next generation of scientists, innovators, and problem-solvers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
