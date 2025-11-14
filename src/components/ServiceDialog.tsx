import { useState, useEffect } from 'react';
import { X, Check, ChevronDown, ChevronUp } from 'lucide-react';
import * as Icons from 'lucide-react';
import { LucideIcon } from 'lucide-react';
import { Service } from '../types';

interface ServiceDialogProps {
  service: Service;
  onClose: () => void;
}

type TabType = 'overview' | 'included' | 'pricing' | 'enroll';

export function ServiceDialog({ service, onClose }: ServiceDialogProps) {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const IconComponent = (Icons[service.icon as keyof typeof Icons] as LucideIcon) || Icons.Sparkles;

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % service.overview.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + service.overview.images.length) % service.overview.images.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl max-h-[90vh] bg-slate-800 rounded-2xl shadow-2xl flex flex-col animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-700 hover:bg-slate-600 text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
          <div className="lg:w-2/5 p-8 bg-gradient-to-br from-slate-900 to-slate-800 border-b lg:border-b-0 lg:border-r border-cyan-500/20">
            <div className="flex justify-center mb-6">
              <div className="p-6 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl">
                <IconComponent className="w-16 h-16 text-cyan-400" />
              </div>
            </div>

            <h2 className="text-3xl font-bold text-white mb-4 text-center">{service.title}</h2>

            <div className="flex flex-wrap gap-2 justify-center mb-6">
              {service.targetAudience.map((audience) => (
                <span
                  key={audience}
                  className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-sm border border-cyan-500/30"
                >
                  {audience}
                </span>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-center mb-6">
              <div className="text-sm text-cyan-100 mb-1">Starting From</div>
              <div className="text-2xl font-bold text-white">{service.startingPrice}</div>
            </div>

            {service.overview.whoThisIsFor && (
              <div className="mt-6">
                <h4 className="text-lg font-semibold text-white mb-3">Perfect For:</h4>
                <ul className="space-y-2">
                  {service.overview.whoThisIsFor.slice(0, 3).map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-cyan-100 text-sm">
                      <Check className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="lg:w-3/5 flex flex-col">
            <div className="border-b border-cyan-500/20 bg-slate-900/50">
              <div className="flex overflow-x-auto">
                {(['overview', 'included', 'pricing', 'enroll'] as TabType[]).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-4 text-sm font-semibold transition-colors whitespace-nowrap ${
                      activeTab === tab
                        ? 'text-cyan-400 border-b-2 border-cyan-400'
                        : 'text-cyan-100/60 hover:text-cyan-300'
                    }`}
                  >
                    {tab === 'overview' && 'Overview'}
                    {tab === 'included' && "What's Included"}
                    {tab === 'pricing' && 'Pricing & Plans'}
                    {tab === 'enroll' && 'How to Enroll'}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-8">
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <div>
                    {service.overview.description.map((para, index) => (
                      <p key={index} className="text-cyan-100/90 mb-4 leading-relaxed">
                        {para}
                      </p>
                    ))}
                  </div>

                  {service.overview.keyBenefits && (
                    <div>
                      <h3 className="text-xl font-bold text-white mb-4">Key Benefits</h3>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {service.overview.keyBenefits.map((benefit, index) => (
                          <div key={index} className="flex items-start gap-2">
                            <Check className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                            <span className="text-cyan-100 text-sm">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {service.overview.images && service.overview.images.length > 0 && (
                    <div>
                      <h3 className="text-xl font-bold text-white mb-4">Gallery</h3>
                      <div className="relative rounded-xl overflow-hidden bg-slate-700">
                        <img
                          src={service.overview.images[currentImageIndex]}
                          alt={`${service.title} - Image ${currentImageIndex + 1}`}
                          className="w-full h-64 object-cover"
                        />
                        {service.overview.images.length > 1 && (
                          <>
                            <button
                              onClick={prevImage}
                              className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white transition-colors"
                            >
                              <Icons.ChevronLeft className="w-5 h-5" />
                            </button>
                            <button
                              onClick={nextImage}
                              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white transition-colors"
                            >
                              <Icons.ChevronRight className="w-5 h-5" />
                            </button>
                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                              {service.overview.images.map((_, index) => (
                                <button
                                  key={index}
                                  onClick={() => setCurrentImageIndex(index)}
                                  className={`w-2 h-2 rounded-full transition-all ${
                                    index === currentImageIndex ? 'bg-cyan-400 w-6' : 'bg-white/50'
                                  }`}
                                />
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'included' && (
                <div className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    {service.whatsIncluded.features.map((feature, index) => {
                      const FeatureIcon = (Icons[feature.icon as keyof typeof Icons] as LucideIcon) || Icons.Sparkles;
                      return (
                        <div key={index} className="p-4 rounded-xl bg-slate-700/50 border border-cyan-500/20">
                          <div className="flex items-start gap-3">
                            <div className="p-2 rounded-lg bg-cyan-500/20">
                              <FeatureIcon className="w-5 h-5 text-cyan-400" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-white mb-1">{feature.title}</h4>
                              <p className="text-cyan-100/80 text-sm">{feature.description}</p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">Access Details</h3>
                    <ul className="space-y-2">
                      {service.whatsIncluded.accessDetails.map((detail, index) => (
                        <li key={index} className="flex items-start gap-2 text-cyan-100">
                          <Check className="w-4 h-4 text-cyan-400 mt-1 flex-shrink-0" />
                          <span className="text-sm">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {service.whatsIncluded.equipment && (
                    <div>
                      <h3 className="text-xl font-bold text-white mb-3">Equipment/Materials Provided</h3>
                      <ul className="space-y-2">
                        {service.whatsIncluded.equipment.map((item, index) => (
                          <li key={index} className="flex items-start gap-2 text-cyan-100">
                            <Check className="w-4 h-4 text-cyan-400 mt-1 flex-shrink-0" />
                            <span className="text-sm">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">Support Included</h3>
                    <ul className="space-y-2">
                      {service.whatsIncluded.support.map((item, index) => (
                        <li key={index} className="flex items-start gap-2 text-cyan-100">
                          <Check className="w-4 h-4 text-cyan-400 mt-1 flex-shrink-0" />
                          <span className="text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'pricing' && (
                <div className="space-y-6">
                  {service.pricing.tiers ? (
                    <div className="grid md:grid-cols-3 gap-4">
                      {service.pricing.tiers.map((tier, index) => (
                        <div
                          key={index}
                          className={`p-6 rounded-xl border-2 transition-all ${
                            tier.recommended
                              ? 'border-cyan-400 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 shadow-[0_0_30px_rgba(6,182,212,0.2)] scale-105'
                              : 'border-cyan-500/20 bg-slate-700/50'
                          }`}
                        >
                          {tier.recommended && (
                            <div className="inline-block px-3 py-1 rounded-full bg-cyan-400 text-slate-900 text-xs font-bold mb-3">
                              RECOMMENDED
                            </div>
                          )}
                          <h4 className="text-xl font-bold text-white mb-2">{tier.name}</h4>
                          <div className="text-2xl font-bold text-cyan-400 mb-4">{tier.price}</div>
                          <ul className="space-y-2">
                            {tier.features.map((feature, fIndex) => (
                              <li key={fIndex} className="flex items-start gap-2 text-cyan-100 text-sm">
                                <Check className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-6 rounded-xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-400">
                      <h3 className="text-2xl font-bold text-white mb-2">{service.pricing.singlePrice?.amount}</h3>
                      <ul className="space-y-2 mt-4">
                        {service.pricing.singlePrice?.breakdown.map((item, index) => (
                          <li key={index} className="flex items-start gap-2 text-cyan-100">
                            <Check className="w-4 h-4 text-cyan-400 mt-1 flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div>
                    <h3 className="text-lg font-bold text-white mb-3">Payment Options</h3>
                    <div className="flex flex-wrap gap-2">
                      {service.pricing.paymentOptions.map((option) => (
                        <span
                          key={option}
                          className="px-4 py-2 rounded-lg bg-slate-700 text-cyan-300 text-sm border border-cyan-500/30"
                        >
                          {option}
                        </span>
                      ))}
                    </div>
                  </div>

                  {service.pricing.policyLink && (
                    <p className="text-cyan-100/70 text-sm">
                      For cancellation and refund details, please see our{' '}
                      <a href={service.pricing.policyLink} className="text-cyan-400 hover:underline">
                        policy page
                      </a>
                      .
                    </p>
                  )}
                </div>
              )}

              {activeTab === 'enroll' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-4">Enrollment Steps</h3>
                    <div className="space-y-4">
                      {service.howToEnroll.steps.map((step, index) => (
                        <div key={index} className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-white font-bold">
                            {index + 1}
                          </div>
                          <div>
                            <h4 className="font-semibold text-white mb-1">{step.title}</h4>
                            <p className="text-cyan-100/80 text-sm">{step.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {service.howToEnroll.faqs && service.howToEnroll.faqs.length > 0 && (
                    <div>
                      <h3 className="text-xl font-bold text-white mb-4">Frequently Asked Questions</h3>
                      <div className="space-y-3">
                        {service.howToEnroll.faqs.map((faq, index) => (
                          <div
                            key={index}
                            className="rounded-xl bg-slate-700/50 border border-cyan-500/20 overflow-hidden"
                          >
                            <button
                              onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                              className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-700/70 transition-colors"
                            >
                              <span className="font-semibold text-white pr-4">{faq.question}</span>
                              {expandedFaq === index ? (
                                <ChevronUp className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                              ) : (
                                <ChevronDown className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                              )}
                            </button>
                            {expandedFaq === index && (
                              <div className="px-4 pb-4">
                                <p className="text-cyan-100/80 text-sm leading-relaxed">{faq.answer}</p>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="border-t border-cyan-500/20 p-6 bg-slate-900/50 flex flex-col sm:flex-row gap-3">
              <button className="flex-1 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-lg hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all">
                Enroll Now
              </button>
              <button className="px-6 py-3 border-2 border-cyan-500 text-cyan-400 font-semibold rounded-lg hover:bg-cyan-500/10 transition-all">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
