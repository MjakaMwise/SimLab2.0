import { Monitor, Award, Zap, Check, Play } from 'lucide-react';

export function VirtualLabPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Virtual Lab Platform</h1>
          <p className="text-xl text-cyan-100 max-w-3xl mx-auto">
            50+ Interactive Science Simulations Available 24/7
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-8 rounded-2xl bg-white/5 border border-cyan-500/20">
            <div className="inline-flex p-6 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl mb-4">
              <Monitor className="w-12 h-12 text-cyan-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Chemistry</h3>
            <p className="text-cyan-100">20+ Simulations</p>
          </div>

          <div className="text-center p-8 rounded-2xl bg-white/5 border border-cyan-500/20">
            <div className="inline-flex p-6 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl mb-4">
              <Zap className="w-12 h-12 text-blue-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Physics</h3>
            <p className="text-cyan-100">18+ Simulations</p>
          </div>

          <div className="text-center p-8 rounded-2xl bg-white/5 border border-cyan-500/20">
            <div className="inline-flex p-6 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl mb-4">
              <Award className="w-12 h-12 text-purple-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Biology</h3>
            <p className="text-cyan-100">15+ Simulations</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="p-8 rounded-2xl bg-slate-800/50 border border-cyan-500/30">
            <h2 className="text-3xl font-bold text-white mb-6">Free Tier</h2>
            <div className="text-4xl font-bold text-cyan-400 mb-6">KSh 0</div>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                <span className="text-cyan-100">5 simulations per month</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                <span className="text-cyan-100">Basic experiments only</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                <span className="text-cyan-100">Community support</span>
              </li>
            </ul>
            <button className="w-full py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors">
              Start Free
            </button>
          </div>

          <div className="p-8 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-2 border-cyan-400 relative">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-cyan-400 text-slate-900 text-sm font-bold rounded-full">
              RECOMMENDED
            </div>
            <h2 className="text-3xl font-bold text-white mb-6">Premium</h2>
            <div className="text-4xl font-bold text-cyan-400 mb-6">KSh 300/month</div>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                <span className="text-cyan-100">Unlimited simulations</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                <span className="text-cyan-100">All experiments (beginner to advanced)</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                <span className="text-cyan-100">Progress tracking & certificates</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                <span className="text-cyan-100">Unlocks physical lab access</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                <span className="text-cyan-100">Priority support</span>
              </li>
            </ul>
            <button className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-semibold hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all">
              Upgrade to Premium
            </button>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-8">How Certificates Work</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { step: '1', title: 'Complete Experiments', desc: 'Finish simulations and pass assessments' },
              { step: '2', title: 'Earn Badges', desc: 'Collect badges for each module completed' },
              { step: '3', title: 'Unlock Access', desc: 'Certificates unlock physical lab sessions' }
            ].map((item) => (
              <div key={item.step} className="text-center p-6 rounded-xl bg-white/5 border border-cyan-500/20">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-cyan-100">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center p-12 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-700 border border-cyan-500/30">
          <h2 className="text-3xl font-bold text-white mb-4">Try a Sample Simulation</h2>
          <p className="text-cyan-100 mb-8 max-w-2xl mx-auto">
            Experience our interactive virtual labs with this free demo experiment
          </p>
          <button className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-lg font-semibold rounded-full hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all">
            <Play className="w-6 h-6" />
            Launch Demo Lab
          </button>
        </div>
      </div>
    </div>
  );
}
