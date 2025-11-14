import { School, Users, Calendar, TrendingUp, Download, Check } from 'lucide-react';
import { useState } from 'react';

export function SchoolsPage() {
  const [studentCount, setStudentCount] = useState(100);
  const annualCost = 50000;
  const costPerStudent = annualCost / studentCount;
  const alternativeCost = studentCount * 500 * 12;
  const savings = alternativeCost - annualCost;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <div className="flex justify-center gap-4 mb-6">
            <School className="w-16 h-16 text-cyan-400" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Transform Your School's Science Education
          </h1>
          <p className="text-xl text-cyan-100 max-w-3xl mx-auto">
            Comprehensive STEM solutions for educational institutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            { icon: Users, title: 'Whole-School Access', desc: 'Virtual lab for all students' },
            { icon: Calendar, title: 'Priority Booking', desc: 'First access to physical labs' },
            { icon: TrendingUp, title: 'Better Results', desc: '40% improvement in exams' },
            { icon: Download, title: 'Free Resources', desc: 'Curriculum guides included' }
          ].map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div key={benefit.title} className="p-6 rounded-2xl bg-white/5 border border-cyan-500/20 text-center">
                <div className="inline-flex p-4 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl mb-4">
                  <Icon className="w-8 h-8 text-cyan-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{benefit.title}</h3>
                <p className="text-cyan-100/80 text-sm">{benefit.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mb-16 p-8 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/30">
          <h2 className="text-3xl font-bold text-white text-center mb-8">School Partnership</h2>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">What's Included</h3>
              <ul className="space-y-3">
                {[
                  'Unlimited virtual lab access for all students',
                  'Priority physical lab booking',
                  '20% discount on holiday programs',
                  '15% discount on equipment rental',
                  'Teacher training sessions',
                  'Curriculum integration support',
                  'Progress tracking dashboard',
                  'Dedicated account manager'
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                    <span className="text-cyan-100">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="p-6 rounded-xl bg-slate-800/50 border border-cyan-500/30 mb-6">
                <div className="text-center mb-4">
                  <div className="text-5xl font-bold text-cyan-400 mb-2">KSh 50,000</div>
                  <div className="text-cyan-100">per year</div>
                </div>
              </div>

              <div className="p-6 rounded-xl bg-slate-800/50 border border-cyan-500/30">
                <h4 className="text-lg font-bold text-white mb-4">ROI Calculator</h4>
                <div className="mb-4">
                  <label className="block text-cyan-100 mb-2">Number of Students:</label>
                  <input
                    type="range"
                    min="50"
                    max="500"
                    step="10"
                    value={studentCount}
                    onChange={(e) => setStudentCount(Number(e.target.value))}
                    className="w-full"
                  />
                  <div className="text-center text-2xl font-bold text-cyan-400 mt-2">{studentCount}</div>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-cyan-100">
                    <span>Cost per student/year:</span>
                    <span className="font-bold">KSh {costPerStudent.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-cyan-100">
                    <span>Individual memberships would cost:</span>
                    <span className="font-bold">KSh {alternativeCost.toLocaleString()}</span>
                  </div>
                  <div className="pt-2 border-t border-cyan-500/30 flex justify-between text-green-400">
                    <span className="font-bold">Your Savings:</span>
                    <span className="font-bold">KSh {savings.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-lg font-semibold rounded-full hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all">
              Request Partnership Information
            </button>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-8">Success Stories</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { school: 'Mombasa High School', improvement: '+40%', quote: 'Our students\' KCSE scores improved dramatically' },
              { school: 'Nairobi Girls School', improvement: '+35%', quote: 'Best investment in our science department' },
              { school: 'Kisumu Academy', improvement: '+45%', quote: 'Students are more engaged than ever' }
            ].map((story) => (
              <div key={story.school} className="p-6 rounded-xl bg-white/5 border border-cyan-500/20">
                <div className="text-4xl font-bold text-cyan-400 mb-2">{story.improvement}</div>
                <h3 className="text-xl font-bold text-white mb-2">{story.school}</h3>
                <p className="text-cyan-100 italic">{story.quote}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center p-8 rounded-2xl bg-slate-800/50 border border-cyan-500/30">
          <h2 className="text-2xl font-bold text-white mb-4">Download Resources</h2>
          <div className="flex flex-wrap gap-4 justify-center">
            {['Partnership Brochure', 'Curriculum Guide', 'Pricing Sheet'].map((doc) => (
              <button key={doc} className="flex items-center gap-2 px-6 py-3 bg-cyan-500/20 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-colors">
                <Download className="w-5 h-5" />
                {doc}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
