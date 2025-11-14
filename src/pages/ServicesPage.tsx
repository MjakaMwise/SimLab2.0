import { ServicesGrid } from '../components/ServicesGrid';

export function ServicesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Our Services
          </h1>
          <p className="text-xl text-cyan-100 max-w-3xl mx-auto">
            Comprehensive STEM education solutions for individuals, schools, and organizations
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mt-6 rounded-full" />
        </div>
        <ServicesGrid />
      </div>
    </div>
  );
}
