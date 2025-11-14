import { useState, useEffect } from 'react';
import { X, Calendar, Clock, MapPin, Lightbulb, Shield, Bot, Heart, Phone, Copy, Check, ChevronLeft, ChevronRight, Droplet, Cookie } from 'lucide-react';

interface HolidayProgramPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export function HolidayProgramPopup({ isOpen, onClose }: HolidayProgramPopupProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const slides = [
    {
      image: 'https://images.pexels.com/photos/8617838/pexels-photo-8617838.jpeg',
      title: 'S.T.E.A.M Holiday Classes',
      subtitle: 'Technology in Climate Action'
    },
    {
      image: 'https://images.pexels.com/photos/3735747/pexels-photo-3735747.jpeg',
      title: 'Climate Innovation',
      subtitle: 'Recycling & Sustainability Projects'
    },
    {
      image: 'https://images.pexels.com/photos/8438979/pexels-photo-8438979.jpeg',
      title: 'Robotics & Science',
      subtitle: 'Hands-On Experiments'
    },
    {
      image: 'https://images.pexels.com/photos/5905492/pexels-photo-5905492.jpeg',
      title: 'Tech & Digital Safety',
      subtitle: 'Safe Online Learning'
    },
    {
      image: 'https://images.pexels.com/photos/8500345/pexels-photo-8500345.jpeg',
      title: 'Join Us!',
      subtitle: 'I.O.Me001 Innovation Center'
    }
  ];

  const programStartDate = new Date('2025-11-10');
  const today = new Date();
  const daysUntilStart = Math.ceil((programStartDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  const isUrgent = daysUntilStart > 0 && daysUntilStart <= 7;
  const hasStarted = daysUntilStart <= 0;

  useEffect(() => {
    if (!isOpen) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isOpen, slides.length]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fadeIn">
      <div
        className="absolute inset-0 bg-slate-900/80 dark:bg-slate-900/80 bg-gray-900/50 backdrop-blur-md"
        onClick={onClose}
      />

      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-slate-800 dark:bg-slate-800 bg-white rounded-2xl shadow-2xl border-2 border-cyan-500 shadow-cyan-500/20 animate-scaleIn">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-slate-900/80 dark:bg-slate-900/80 bg-white/90 rounded-full text-cyan-400 hover:text-cyan-300 hover:rotate-90 transition-all duration-300"
          aria-label="Close popup"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="relative h-64 md:h-80 lg:h-96 overflow-hidden rounded-t-2xl">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-600 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <h3 className="text-3xl md:text-4xl font-bold mb-2">{slide.title}</h3>
                <p className="text-xl text-cyan-400">{slide.subtitle}</p>
              </div>
            </div>
          ))}

          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-slate-900/60 hover:bg-slate-900/80 rounded-full text-cyan-400 transition-all"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-slate-900/60 hover:bg-slate-900/80 rounded-full text-cyan-400 transition-all"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentSlide ? 'bg-cyan-400 w-8' : 'bg-white/50'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="p-6 md:p-8">
          {isUrgent && !hasStarted && (
            <div className="mb-4 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg text-white text-center font-bold animate-pulse">
              LIMITED SLOTS - STARTING IN {daysUntilStart} DAYS!
            </div>
          )}

          {hasStarted && (
            <div className="mb-4 px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 rounded-lg text-white text-center font-bold">
              PROGRAM NOW IN SESSION - CALL TO JOIN!
            </div>
          )}

          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-4">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 dark:text-cyan-400 text-cyan-600 rounded-full text-sm font-semibold border border-cyan-500/30">
                  Ages 10-17 years
                </span>
                <span className="px-3 py-1 bg-blue-500/20 text-blue-400 dark:text-blue-400 text-blue-600 rounded-full text-sm font-semibold border border-blue-500/30">
                  2-Week Program
                </span>
              </div>

              <h2 className="text-2xl md:text-3xl font-bold text-white dark:text-white text-slate-900 mb-2">
                S.T.E.A.M Holiday Classes
              </h2>
              <p className="text-xl text-cyan-400 dark:text-cyan-400 text-cyan-600 font-semibold mb-4">
                Technology in Climate Action
              </p>
              <p className="text-sm text-cyan-100/80 dark:text-cyan-100/80 text-slate-600 mb-2">
                Science | Technology | Engineering | Arts | Mathematics
              </p>

              <div className="space-y-3 mb-4">
                <div className="flex items-start gap-3 text-white dark:text-white text-slate-900">
                  <Calendar className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-bold">10-21 November 2025</span>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-cyan-400 dark:text-cyan-400 text-cyan-600">
                  <Clock className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <span className="font-semibold">8:30am - 12:00pm</span>
                </div>
                <div className="flex items-start gap-3 text-white dark:text-white text-slate-900">
                  <MapPin className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-semibold">I.O.Me001 Social Innovation Center</div>
                    <div className="text-sm text-cyan-100/60 dark:text-cyan-100/60 text-slate-600">
                      Kwale Road (Opposite Kenya Forest), Kizingo, Mombasa
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-cyan-100 dark:text-cyan-100 text-slate-700 mb-6 leading-relaxed">
                Join our hands-on S.T.E.A.M program focused on Technology in Climate Action!
                Experience climate innovation, digital safety, robotics, and more in a safe, engaging environment.
              </p>

              <div className="grid sm:grid-cols-2 gap-3">
                <div className="flex items-center gap-3 p-3 bg-cyan-500/10 dark:bg-cyan-500/10 bg-cyan-50 rounded-lg border border-cyan-500/20">
                  <Lightbulb className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                  <span className="text-sm text-white dark:text-white text-slate-900">Climate Innovation & Recycling</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-cyan-500/10 dark:bg-cyan-500/10 bg-cyan-50 rounded-lg border border-cyan-500/20">
                  <Shield className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                  <span className="text-sm text-white dark:text-white text-slate-900">Tech & Digital Safety</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-cyan-500/10 dark:bg-cyan-500/10 bg-cyan-50 rounded-lg border border-cyan-500/20">
                  <Bot className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                  <span className="text-sm text-white dark:text-white text-slate-900">Hands-On Science & Robotics</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-cyan-500/10 dark:bg-cyan-500/10 bg-cyan-50 rounded-lg border border-cyan-500/20">
                  <Heart className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                  <span className="text-sm text-white dark:text-white text-slate-900">First Aid Training</span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-amber-500/10 dark:bg-amber-500/10 bg-amber-50 rounded-lg border border-amber-500/20 mt-4">
                <Droplet className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-amber-100 dark:text-amber-100 text-amber-900">
                  <span className="font-semibold">Remember:</span> Carry your snacks and refillable water bottle
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-6 bg-slate-900 dark:bg-slate-900 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl border-2 border-cyan-500 shadow-lg shadow-cyan-500/20">
                <div className="text-center mb-4">
                  <div className="text-sm text-cyan-400 dark:text-cyan-400 text-cyan-600 mb-2">Program Fee</div>
                  <div className="text-4xl font-bold text-white dark:text-white text-slate-900 mb-1">KES 4,000</div>
                  <div className="text-sm text-cyan-100 dark:text-cyan-100 text-slate-600">per week</div>
                </div>
              </div>

              <div className="p-4 bg-white/5 dark:bg-white/5 bg-white rounded-xl border border-cyan-500/30 dark:border-cyan-500/30 border-gray-200">
                <div className="text-cyan-400 dark:text-cyan-400 text-cyan-600 font-semibold mb-3 text-center">Easy Payment</div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 bg-slate-800/50 dark:bg-slate-800/50 bg-gray-100 rounded">
                    <div>
                      <div className="text-xs text-cyan-100/60 dark:text-cyan-100/60 text-slate-500">Paybill</div>
                      <div className="font-mono font-bold text-white dark:text-white text-slate-900">522533</div>
                    </div>
                    <button
                      onClick={() => copyToClipboard('522533', 'paybill')}
                      className="p-2 hover:bg-cyan-500/20 rounded transition-colors"
                      title="Copy to clipboard"
                    >
                      {copiedField === 'paybill' ? (
                        <Check className="w-4 h-4 text-green-400" />
                      ) : (
                        <Copy className="w-4 h-4 text-cyan-400" />
                      )}
                    </button>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-slate-800/50 dark:bg-slate-800/50 bg-gray-100 rounded">
                    <div>
                      <div className="text-xs text-cyan-100/60 dark:text-cyan-100/60 text-slate-500">Account</div>
                      <div className="font-mono font-bold text-white dark:text-white text-slate-900">7913235</div>
                    </div>
                    <button
                      onClick={() => copyToClipboard('7913235', 'account')}
                      className="p-2 hover:bg-cyan-500/20 rounded transition-colors"
                      title="Copy to clipboard"
                    >
                      {copiedField === 'account' ? (
                        <Check className="w-4 h-4 text-green-400" />
                      ) : (
                        <Copy className="w-4 h-4 text-cyan-400" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <a
                href="https://tinyurl.com/STEAM-NOV"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full px-6 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-center font-bold rounded-lg hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all"
              >
                Register Now
              </a>

              <a
                href="tel:+254797981504"
                className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-transparent border-2 border-cyan-500 text-cyan-400 dark:text-cyan-400 text-cyan-600 text-center font-semibold rounded-lg hover:bg-cyan-500/10 transition-all"
              >
                <Phone className="w-5 h-5" />
                Call for Info
              </a>

              <div className="text-center text-xs text-cyan-100/60 dark:text-cyan-100/60 text-slate-500">
                <div>+254 797 981 504</div>
              </div>

              <div className="pt-4 border-t border-cyan-500/20 dark:border-cyan-500/20 border-gray-200">
                <div className="text-xs text-center text-cyan-100/60 dark:text-cyan-100/60 text-slate-500 mb-2">Partners</div>
                <div className="flex justify-center gap-4 text-xs text-cyan-100 dark:text-cyan-100 text-slate-600">
                  <span>Kenya Red Cross</span>
                  <span>•</span>
                  <span>ICHA</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-cyan-500/20 dark:border-cyan-500/20 border-gray-200">
            <div className="flex justify-center gap-4 text-sm text-cyan-100/60 dark:text-cyan-100/60 text-slate-500">
              <span>Follow us: @iome254</span>
              <span>•</span>
              <a href="#" className="hover:text-cyan-400 transition-colors">Facebook</a>
              <span>•</span>
              <a href="#" className="hover:text-cyan-400 transition-colors">Instagram</a>
              <span>•</span>
              <a href="#" className="hover:text-cyan-400 transition-colors">TikTok</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
