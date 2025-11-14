import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { services } from '../data/services';
import { getIconComponent } from '../components/ServiceCard';

export function ServiceDetailPage() {
  const { serviceId } = useParams<{ serviceId: string }>();
  const navigate = useNavigate();
  const service = services.find(s => s.id === serviceId);

  if (!service) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 dark:from-slate-900 dark:to-slate-800 from-gray-50 to-white pt-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white dark:text-white text-slate-900 mb-4">Service Not Found</h1>
          <Link to="/services" className="text-cyan-400 hover:text-cyan-300">
            Back to Services
          </Link>
        </div>
      </div>
    );
  }

  const Icon = getIconComponent(service.icon);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 dark:from-slate-900 dark:to-slate-800 from-gray-50 to-white pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-8 transition-all duration-300 hover:gap-3"
        >
          <ArrowLeft className="w-5 h-5" />
          Back
        </button>

        <div
          className="mb-12 animate-fade-in-up"
          style={{ animationDelay: "0.1s" }}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="p-4 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl">
              <Icon className="w-12 h-12 text-white" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white dark:text-white text-slate-900">
                {service.title}
              </h1>
              <p className="text-xl text-cyan-400 dark:text-cyan-400 text-cyan-600 mt-2">
                {service.startingPrice}
              </p>
            </div>
          </div>
          <p className="text-xl text-cyan-100 dark:text-cyan-100 text-slate-700">
            {service.shortDescription}
          </p>
        </div>

        {service.overview.images && (
          <div className="grid md:grid-cols-3 gap-4 mb-12">
            {service.overview.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`${service.title} ${index + 1}`}
                className="w-full h-64 object-cover rounded-xl"
              />
            ))}
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2 space-y-8">
            <section>
              <h2 className="text-3xl font-bold text-white dark:text-white text-slate-900 mb-4">
                Overview
              </h2>
              <div className="space-y-4">
                {service.overview.description.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-cyan-100 dark:text-cyan-100 text-slate-700 leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-2xl font-bold text-white dark:text-white text-slate-900 mb-4">
                Who This Is For
              </h3>
              <ul className="space-y-2">
                {service.overview.whoThisIsFor.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-cyan-100 dark:text-cyan-100 text-slate-700"
                  >
                    <Check className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-1" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="text-2xl font-bold text-white dark:text-white text-slate-900 mb-4">
                Key Benefits
              </h3>
              <ul className="space-y-2">
                {service.overview.keyBenefits.map((benefit, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-cyan-100 dark:text-cyan-100 text-slate-700"
                  >
                    <Check className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-1" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white dark:text-white text-slate-900 mb-6">
                What's Included
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {service.whatsIncluded.features.map((feature, index) => {
                  const FeatureIcon = getIconComponent(feature.icon);
                  return (
                    <div
                      key={index}
                      className="p-6 bg-white/5 dark:bg-white/5 bg-white rounded-xl border border-cyan-500/30 dark:border-cyan-500/30 border-gray-200"
                    >
                      <FeatureIcon className="w-8 h-8 text-cyan-400 mb-3" />
                      <h4 className="text-lg font-semibold text-white dark:text-white text-slate-900 mb-2">
                        {feature.title}
                      </h4>
                      <p className="text-sm text-cyan-100/80 dark:text-cyan-100/80 text-slate-600">
                        {feature.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white dark:text-white text-slate-900 mb-6">
                How To Enroll
              </h2>
              <div className="space-y-6">
                {service.howToEnroll.steps.map((step, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-semibold text-white dark:text-white text-slate-900 mb-2">
                        {step.title}
                      </h4>
                      <p className="text-cyan-100 dark:text-cyan-100 text-slate-700">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white dark:text-white text-slate-900 mb-6">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {service.howToEnroll.faqs.map((faq, index) => (
                  <div
                    key={index}
                    className="p-6 bg-white/5 dark:bg-white/5 bg-white rounded-xl border border-cyan-500/20 dark:border-cyan-500/20 border-gray-200"
                  >
                    <h4 className="text-lg font-semibold text-white dark:text-white text-slate-900 mb-2">
                      {faq.question}
                    </h4>
                    <p className="text-cyan-100/80 dark:text-cyan-100/80 text-slate-600">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div className="p-6 bg-white/5 dark:bg-white/5 bg-white rounded-xl border-2 border-cyan-500 shadow-lg shadow-cyan-500/20">
                <h3 className="text-2xl font-bold text-white dark:text-white text-slate-900 mb-6">
                  Pricing
                </h3>

                <h3 className="text-2xl font-bold text-white dark:text-white text-slate-900 mb-6">
                 Contact Us for Pricing
                </h3>
                {service.pricing.singlePrice && (
                  <div>
                    <p className="text-3xl font-bold text-cyan-400 dark:text-cyan-400 text-cyan-600 mb-4">
                      {service.pricing.singlePrice.amount}
                    </p>
                    {service.pricing.singlePrice.breakdown && (
                      <ul className="space-y-2">
                        {service.pricing.singlePrice.breakdown.map(
                          (item, index) => (
                            <li
                              key={index}
                              className="text-sm text-cyan-100 dark:text-cyan-100 text-slate-700"
                            >
                              • {item}
                            </li>
                          )
                        )}
                      </ul>
                    )}
                  </div>
                )}

                <div className="mt-6 pt-6 border-t border-cyan-500/20 dark:border-cyan-500/20 border-gray-200">
                  <p className="text-sm text-cyan-100/60 dark:text-cyan-100/60 text-slate-500 mb-3">
                    Payment Options:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {service.pricing.paymentOptions.map((option, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-cyan-500/20 dark:bg-cyan-500/20 bg-cyan-100 text-cyan-100 dark:text-cyan-100 text-slate-700 text-xs rounded-full"
                      >
                        {option}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  to="/contact"
                  className="block w-full mt-6 px-6 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-center font-bold rounded-lg hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all"
                >
                  Get Started
                </Link>
              </div>

              <div className="p-6 bg-white/5 dark:bg-white/5 bg-white rounded-xl border border-cyan-500/20 dark:border-cyan-500/20 border-gray-200">
                <h4 className="text-lg font-semibold text-white dark:text-white text-slate-900 mb-3">
                  Need Help?
                </h4>
                <p className="text-sm text-cyan-100/80 dark:text-cyan-100/80 text-slate-600 mb-4">
                  Have questions? Our team is here to help you choose the right
                  plan.
                </p>
                <Link
                  to="/contact"
                  className="block w-full px-4 py-2 border-2 border-cyan-500 text-cyan-400 dark:text-cyan-400 text-cyan-600 text-center font-semibold rounded-lg hover:bg-cyan-500/10 transition-all"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
