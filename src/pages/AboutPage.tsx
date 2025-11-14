import { Target, Telescope, Beaker, Users } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">About SimLab Kenya</h1>
          <p className="text-xl text-cyan-100">Empowering the next generation of scientists and innovators</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="p-8 rounded-2xl bg-white/5 border border-cyan-500/20">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-4 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white">Our Mission</h2>
            </div>
            <p className="text-cyan-100 text-lg leading-relaxed">
              Empowering Students through Science, Innovation, and Creativity for a Sustainable Future
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-white/5 border border-cyan-500/20">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-4 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl">
                <Telescope className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white">Our Vision</h2>
            </div>
            <p className="text-cyan-100 text-lg leading-relaxed">
              To be Kenya's leading provider of innovative STEM education solutions, bridging traditional learning with modern scientific exploration
            </p>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-4xl font-bold text-white text-center mb-12">Our Labs</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Chemistry Lab', icon: Beaker, desc: 'State-of-the-art equipment for chemical analysis and synthesis', image: 'https://images.pexels.com/photos/2280547/pexels-photo-2280547.jpeg' },
              { name: 'Physics Lab', icon: Beaker, desc: 'Advanced tools for mechanics, electricity, and optics experiments', image: 'https://images.pexels.com/photos/256490/pexels-photo-256490.jpeg' },
              { name: 'Biology Lab', icon: Beaker, desc: 'Modern microscopy and biological research facilities', image: 'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg' }
            ].map((lab) => {
              const Icon = lab.icon;
              return (
                <div key={lab.name} className="group rounded-2xl overflow-hidden bg-white/5 border border-cyan-500/20 hover:border-cyan-500 transition-all">
                  <div className="relative h-48 overflow-hidden">
                    <img src={lab.image} alt={lab.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Icon className="w-6 h-6 text-cyan-400" />
                      <h3 className="text-2xl font-bold text-white">{lab.name}</h3>
                    </div>
                    <p className="text-cyan-100">{lab.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mb-16 p-8 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/30">
          <h2 className="text-3xl font-bold text-white text-center mb-8">Our Approach</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Hybrid Learning', desc: 'Combining virtual simulations with hands-on physical experiments for comprehensive understanding' },
              { title: 'Theme-Based', desc: 'Currently focused on Climate Change & Sustainability for real-world relevance' },
              { title: 'Gamified Progress', desc: 'Earn badges, certificates, and unlock new experiments as you learn' }
            ].map((approach, index) => (
              <div key={approach.title} className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                  {index + 1}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{approach.title}</h3>
                <p className="text-cyan-100">{approach.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center p-12 rounded-2xl bg-slate-800/50 border border-cyan-500/30">
          <Users className="w-16 h-16 text-cyan-400 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">Join Our Community</h2>
          <p className="text-cyan-100 text-lg mb-6 max-w-2xl mx-auto">
            Over 50 partner schools, 2,500+ students, and counting. Be part of Kenya's STEM revolution.
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-lg font-semibold rounded-full hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all">
            Get Started Today
          </button>
        </div>
      </div>
    </div>
  );
}
