import { useEffect, useRef, useState } from 'react';
import { School, Users, Beaker, Trophy } from 'lucide-react';

export function QuickStats() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState({ schools: 0, students: 0, experiments: 0, awards: 0 });

  const targetCounts = {
    schools: 50,
    students: 2500,
    experiments: 10000,
    awards: 75
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;

      setCounts({
        schools: Math.floor(targetCounts.schools * progress),
        students: Math.floor(targetCounts.students * progress),
        experiments: Math.floor(targetCounts.experiments * progress),
        awards: Math.floor(targetCounts.awards * progress)
      });

      if (currentStep >= steps) {
        clearInterval(interval);
        setCounts(targetCounts);
      }
    }, stepDuration);

    return () => clearInterval(interval);
  }, [isVisible]);

  const stats = [
    {
      icon: School,
      value: counts.schools,
      suffix: '+',
      label: 'Partner Schools',
      color: 'from-cyan-500 to-blue-500'
    },
    {
      icon: Users,
      value: counts.students,
      suffix: '+',
      label: 'Students Reached',
      color: 'from-blue-500 to-purple-500'
    },
    {
      icon: Beaker,
      value: counts.experiments,
      suffix: '+',
      label: 'Experiments Conducted',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Trophy,
      value: counts.awards,
      suffix: '+',
      label: 'Competition Awards',
      color: 'from-pink-500 to-cyan-500'
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our Impact
          </h2>
          <p className="text-xl text-cyan-100">
            Making a difference in STEM education across Kenya
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className={`text-center transform transition-all duration-700 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="relative inline-block mb-6">
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="rgba(6,182,212,0.1)"
                      strokeWidth="8"
                      fill="none"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="url(#gradient-${index})"
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 56}`}
                      strokeDashoffset={`${2 * Math.PI * 56 * (1 - (isVisible ? 0.75 : 0))}`}
                      strokeLinecap="round"
                      className="transition-all duration-2000"
                    />
                    <defs>
                      <linearGradient id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#06b6d4" />
                        <stop offset="100%" stopColor="#3b82f6" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className={`p-4 rounded-full bg-gradient-to-br ${stat.color}`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>

                <div className="text-5xl font-bold text-white mb-2">
                  {stat.value.toLocaleString()}{stat.suffix}
                </div>
                <div className="text-cyan-100 text-lg">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
