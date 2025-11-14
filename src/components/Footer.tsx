import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contact" className="bg-slate-900 dark:bg-slate-900 bg-white border-t border-cyan-500/20 dark:border-cyan-500/20 border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold text-white dark:text-white text-slate-900 mb-4">SimLab</h3>
            <p className="text-cyan-100/70 dark:text-cyan-100/70 text-slate-600 mb-4">
              Empowering Students through Science, Innovation, and Creativity for a Sustainable Future
            </p>
          </div>

          <div>
            <h4 className="text-white dark:text-white text-slate-900 font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-cyan-100/70 dark:text-cyan-100/70 text-slate-600 hover:text-cyan-400 transition-colors"
                >
                  Our Services
                </button>
              </li>
              <li>
                <a href="#" className="text-cyan-100/70 dark:text-cyan-100/70 text-slate-600 hover:text-cyan-400 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-cyan-100/70 dark:text-cyan-100/70 text-slate-600 hover:text-cyan-400 transition-colors">
                  Virtual Lab
                </a>
              </li>
              <li>
                <a href="#" className="text-cyan-100/70 dark:text-cyan-100/70 text-slate-600 hover:text-cyan-400 transition-colors">
                  STEM Shop
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white dark:text-white text-slate-900 font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-cyan-100/70 hover:text-cyan-400 transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-cyan-100/70 hover:text-cyan-400 transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-cyan-100/70 hover:text-cyan-400 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-cyan-100/70 hover:text-cyan-400 transition-colors">
                  Refund Policy
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-cyan-100/70">
                <Mail className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <a href="mailto:info@simlab.co.ke" className="hover:text-cyan-400 transition-colors">
                  info@simlab.co.ke
                </a>
              </li>
              <li className="flex items-start gap-2 text-cyan-100/70">
                <Phone className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <a href="tel:+254700000000" className="hover:text-cyan-400 transition-colors">
                  +254 700 000 000
                </a>
              </li>
              <li className="flex items-start gap-2 text-cyan-100/70">
                <MapPin className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>Nairobi, Kenya</span>
              </li>
            </ul>

            <div className="flex gap-3 mt-4">
              <a
                href="#"
                className="p-2 rounded-full bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 hover:scale-110 transition-all"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 hover:scale-110 transition-all"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 hover:scale-110 transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 hover:scale-110 transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-cyan-500/20 text-center text-cyan-100/60 text-sm">
          <p>&copy; {new Date().getFullYear()} SimLab. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
