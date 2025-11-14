import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ShoppingCart, Beaker } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  cartItemCount?: number;
}

export function Header({ cartItemCount = 0 }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location]);

  const services = [
    { name: 'Individual Membership', path: '/services/individual-membership' },
    { name: 'School Partnership', path: '/services/school-partnership' },
    { name: 'Homeschool Support', path: '/services/homeschool-support' },
    { name: 'Virtual Lab Access', path: '/services/virtual-lab-access' },
    { name: 'Science Fair Support', path: '/services/science-fair-support' },
    { name: 'STEM Shop', path: '/shop' },
    { name: 'Science Tutoring', path: '/services/tutoring' }
  ];

  const shopCategories = [
    { name: 'All Products', path: '/shop' },
    { name: 'Games & Learning Tools', path: '/shop?category=games' },
    { name: 'Lab Equipment & Apparel', path: '/shop?category=equipment' },
    { name: 'Experiment Kits', path: '/shop?category=kits' },
    { name: 'Digital Downloads', path: '/shop?category=digital' },
    { name: 'Stickers & Accessories', path: '/shop?category=accessories' }
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-slate-900/95 dark:bg-slate-900/95 bg-white/95 backdrop-blur-md shadow-lg shadow-cyan-500/10 dark:shadow-cyan-500/10 shadow-gray-200'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-cyan-500 rounded-full blur-md opacity-50 group-hover:opacity-75 transition-opacity" />
                <Beaker className="relative w-8 h-8 text-cyan-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-white dark:text-white text-slate-900">SimLab</div>
                <div className="text-xs text-cyan-400 tracking-wider">SCIENCE IN MOTION</div>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-8">
              <div
                className="relative"
                onMouseEnter={() => setActiveDropdown('services')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="flex items-center gap-1 text-white dark:text-white text-slate-900 hover:text-cyan-400 dark:hover:text-cyan-400 transition-colors">
                  Services <ChevronDown className="w-4 h-4" />
                </button>
                {activeDropdown === 'services' && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-slate-800 dark:bg-slate-800 bg-white rounded-lg shadow-xl border border-cyan-500/20 dark:border-cyan-500/20 border-gray-200 py-2 animate-fadeIn">
                    {services.map((service) => (
                      <Link
                        key={service.path}
                        to={service.path}
                        className="block px-4 py-2 text-cyan-100 dark:text-cyan-100 text-slate-700 hover:bg-cyan-500/10 hover:text-cyan-400 transition-colors"
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div
                className="relative"
                onMouseEnter={() => setActiveDropdown('shop')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="flex items-center gap-1 text-white dark:text-white text-slate-900 hover:text-cyan-400 transition-colors">
                  Shop <ChevronDown className="w-4 h-4" />
                </button>
                {activeDropdown === 'shop' && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-slate-800 dark:bg-slate-800 bg-white rounded-lg shadow-xl border border-cyan-500/20 dark:border-cyan-500/20 border-gray-200 py-2 animate-fadeIn">
                    {shopCategories.map((category) => (
                      <Link
                        key={category.path}
                        to={category.path}
                        className="block px-4 py-2 text-cyan-100 dark:text-cyan-100 text-slate-700 hover:bg-cyan-500/10 hover:text-cyan-400 transition-colors"
                      >
                        {category.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                to="/schools"
                className="text-white dark:text-white text-slate-900 hover:text-cyan-400 transition-colors"
              >
                For Schools
              </Link>

              <div
                className="relative"
                onMouseEnter={() => setActiveDropdown('programs')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="flex items-center gap-1 text-white dark:text-white text-slate-900 hover:text-cyan-400 transition-colors">
                  Programs <ChevronDown className="w-4 h-4" />
                </button>
                {activeDropdown === 'programs' && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-slate-800 dark:bg-slate-800 bg-white rounded-lg shadow-xl border border-cyan-500/20 dark:border-cyan-500/20 border-gray-200 py-2 animate-fadeIn">
                    <a
                      href="#holiday-program"
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveDropdown(null);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="block px-4 py-2 text-cyan-100 dark:text-cyan-100 text-slate-700 hover:bg-cyan-500/10 hover:text-cyan-400 transition-colors"
                    >
                      Holiday Programs
                    </a>
                    <Link
                      to="/services/science-fair-support"
                      className="block px-4 py-2 text-cyan-100 dark:text-cyan-100 text-slate-700 hover:bg-cyan-500/10 hover:text-cyan-400 transition-colors"
                    >
                      Science Fair Mentorship
                    </Link>
                    <Link
                      to="/services/stem-shop"
                      className="block px-4 py-2 text-cyan-100 dark:text-cyan-100 text-slate-700 hover:bg-cyan-500/10 hover:text-cyan-400 transition-colors"
                    >
                      Equipment Rental
                    </Link>
                  </div>
                )}
              </div>

              <Link
                to="/virtual-lab"
                className="text-white dark:text-white text-slate-900 hover:text-cyan-400 transition-colors"
              >
                Virtual Lab
              </Link>

              <Link
                to="/about"
                className="text-white dark:text-white text-slate-900 hover:text-cyan-400 transition-colors"
              >
                About
              </Link>

              <Link
                to="/contact"
                className="text-white dark:text-white text-slate-900 hover:text-cyan-400 transition-colors"
              >
                Contact
              </Link>
            </nav>

            <div className="flex items-center gap-4">
              <Link
                to="/virtual-lab"
                className="hidden lg:block px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-colors text-sm font-semibold"
              >
                Try Free Lab
              </Link>

              <ThemeToggle />

              <Link
                to="/cart"
                className="relative p-2 rounded-lg hover:bg-cyan-500/10 transition-colors"
              >
                <ShoppingCart className="w-6 h-6 text-cyan-400" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-cyan-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                    {cartItemCount}
                  </span>
                )}
              </Link>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-cyan-400"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="fixed inset-0 bg-slate-900/80 dark:bg-slate-900/80 bg-gray-900/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="fixed top-0 right-0 bottom-0 w-80 bg-slate-900 dark:bg-slate-900 bg-white shadow-xl overflow-y-auto animate-slideInRight">
            <div className="p-6 space-y-6">
              <div className="flex items-center justify-between mb-8">
                <div className="text-xl font-bold text-white dark:text-white text-slate-900">Menu</div>
                <button onClick={() => setIsMobileMenuOpen(false)} className="text-cyan-400">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div>
                <div className="text-sm font-semibold text-cyan-400 mb-3">SERVICES</div>
                <div className="space-y-2">
                  {services.map((service) => (
                    <Link
                      key={service.path}
                      to={service.path}
                      className="block py-2 text-cyan-100 dark:text-cyan-100 text-slate-700 hover:text-cyan-400 transition-colors"
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-sm font-semibold text-cyan-400 mb-3">SHOP</div>
                <div className="space-y-2">
                  {shopCategories.map((category) => (
                    <Link
                      key={category.path}
                      to={category.path}
                      className="block py-2 text-cyan-100 dark:text-cyan-100 text-slate-700 hover:text-cyan-400 transition-colors"
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Link
                  to="/schools"
                  className="block py-2 text-cyan-100 dark:text-cyan-100 text-slate-700 hover:text-cyan-400 transition-colors"
                >
                  For Schools
                </Link>
                <a
                  href="#holiday-program"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="block py-2 text-cyan-100 dark:text-cyan-100 text-slate-700 hover:text-cyan-400 transition-colors"
                >
                  Holiday Programs
                </a>
                <Link
                  to="/services/science-fair-support"
                  className="block py-2 text-cyan-100 dark:text-cyan-100 text-slate-700 hover:text-cyan-400 transition-colors"
                >
                  Science Fair Mentorship
                </Link>
                <Link
                  to="/services/stem-shop"
                  className="block py-2 text-cyan-100 dark:text-cyan-100 text-slate-700 hover:text-cyan-400 transition-colors"
                >
                  Equipment Rental
                </Link>
                <Link
                  to="/virtual-lab"
                  className="block py-2 text-cyan-100 dark:text-cyan-100 text-slate-700 hover:text-cyan-400 transition-colors"
                >
                  Virtual Lab
                </Link>
                <Link
                  to="/about"
                  className="block py-2 text-cyan-100 dark:text-cyan-100 text-slate-700 hover:text-cyan-400 transition-colors"
                >
                  About
                </Link>
                <Link
                  to="/contact"
                  className="block py-2 text-cyan-100 dark:text-cyan-100 text-slate-700 hover:text-cyan-400 transition-colors"
                >
                  Contact
                </Link>
              </div>

              <Link
                to="/virtual-lab"
                className="block w-full px-4 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-center rounded-lg font-semibold"
              >
                Try Free Lab
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
