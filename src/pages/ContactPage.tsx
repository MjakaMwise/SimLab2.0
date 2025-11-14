import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { useState, FormEvent } from "react";

interface FormResponse {
  success: boolean;
  message?: string;
}

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    category: "general",
    message: "",
    preferredContact: "email" as "email" | "phone" | "either",
  });

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [referenceNumber, setReferenceNumber] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateKenyanPhone = (phone: string): boolean => {
    const phoneRegex = /^(\+254|0)?[17]\d{8}$/;
    return phoneRegex.test(phone.replace(/\s/g, ""));
  };

  const generateReferenceNumber = (): string => {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `REF-${timestamp}-${random}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    if (!validateEmail(formData.email)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address");
      return;
    }

    if (formData.phone && !validateKenyanPhone(formData.phone)) {
      setStatus("error");
      setErrorMessage(
        "Please enter a valid Kenyan phone number (e.g., +254 7XX XXX XXX)"
      );
      return;
    }

    try {
      const webFormData = new FormData();
      webFormData.append("access_key", "af7b96e8-4a4e-4d23-b8bb-effb7ef79c95");
      webFormData.append("name", formData.name);
      webFormData.append("email", formData.email);
      webFormData.append("phone", formData.phone);
      webFormData.append("subject", formData.subject);
      webFormData.append("category", formData.category);
      webFormData.append("message", formData.message);
      webFormData.append("preferredContact", formData.preferredContact);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: webFormData,
      });

      const data: FormResponse = await response.json();

      if (data.success) {
        setStatus("success");
        const refNumber = generateReferenceNumber();
        setReferenceNumber(refNumber);

        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          category: "general",
          message: "",
          preferredContact: "email",
        });

        setTimeout(() => {
          setStatus("idle");
        }, 10000);
      } else {
        setStatus("error");
        setErrorMessage(
          data.message || "Failed to send message. Please try again."
        );
      }
    } catch (error) {
      setStatus("error");
      setErrorMessage("An unexpected error occurred. Please call us directly.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Contact Us
          </h1>
          <p className="text-xl text-cyan-100">Get in touch with our team</p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mt-6 rounded-full" />
        </div>

        {status === "success" && (
          <div className="max-w-2xl mx-auto mb-8 p-6 bg-green-500/10 border-2 border-green-500 rounded-xl">
            <div className="flex items-start gap-4">
              <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="text-lg font-bold text-green-400 mb-2">
                  Message Sent Successfully!
                </h3>
                <p className="text-green-300 mb-2">
                  Thank you for contacting us. We've received your message and
                  will respond within 24-48 hours.
                </p>
                <div className="p-3 bg-white/10 rounded-lg mt-3">
                  <p className="text-sm text-green-400 mb-1">
                    Reference Number:
                  </p>
                  <p className="font-mono font-bold text-green-300">
                    {referenceNumber}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {status === "error" && (
          <div className="max-w-2xl mx-auto mb-8 p-6 bg-red-500/10 border-2 border-red-500 rounded-xl">
            <div className="flex items-start gap-4">
              <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="text-lg font-bold text-red-400 mb-2">
                  Submission Failed
                </h3>
                <p className="text-red-300 mb-3">{errorMessage}</p>
                <p className="text-sm text-red-300">
                  Please try again or call us directly at{" "}
                  <a href="tel:+254712345678" className="font-bold underline">
                    +254 712 345 678
                  </a>
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="p-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border border-cyan-500/30 shadow-xl">
            <h2 className="text-3xl font-bold text-white mb-8">Get In Touch</h2>

            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-cyan-500/20 rounded-lg">
                  <Mail className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <div className="text-sm text-cyan-100/60 mb-1">Email</div>
                  <a
                    href="mailto:info@iome001.com"
                    className="text-cyan-400 hover:text-cyan-300 transition-colors text-lg"
                  >
                    info@iome001.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-cyan-500/20 rounded-lg">
                  <Phone className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <div className="text-sm text-cyan-100/60 mb-1">Phone</div>
                  <a
                    href="tel:+254712345678"
                    className="text-cyan-400 hover:text-cyan-300 transition-colors text-lg"
                  >
                    +254 712 345 678
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-cyan-500/20 rounded-lg">
                  <MapPin className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <div className="text-sm text-cyan-100/60 mb-1">Location</div>
                  <p className="text-cyan-400 text-lg font-semibold">
                    I.O.Me001 Innovation Center
                  </p>
                  <p className="text-cyan-100/80 text-sm">
                    Kwale Road, Kizingo, Mombasa
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-cyan-500/10 rounded-xl border border-cyan-500/30">
              <h3 className="text-lg font-bold text-white mb-3">
                Office Hours
              </h3>
              <div className="space-y-2 text-cyan-100">
                <div className="flex justify-between">
                  <span>Monday - Friday:</span>
                  <span className="font-semibold">8:00 AM - 5:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday:</span>
                  <span className="font-semibold">9:00 AM - 2:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday:</span>
                  <span className="font-semibold">Closed</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 rounded-2xl bg-white/5 border border-cyan-500/30 shadow-xl">
            <h2 className="text-3xl font-bold text-white mb-6">
              Send Us a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-cyan-100 mb-2 font-semibold">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-slate-800 border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  disabled={status === "submitting"}
                />
              </div>

              <div>
                <label className="block text-cyan-100 mb-2 font-semibold">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-slate-800 border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  disabled={status === "submitting"}
                />
              </div>

              <div>
                <label className="block text-cyan-100 mb-2 font-semibold">
                  Phone
                </label>
                <input
                  type="tel"
                  placeholder="+254 7XX XXX XXX"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-slate-800 border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  disabled={status === "submitting"}
                />
              </div>

              <div>
                <label className="block text-cyan-100 mb-2 font-semibold">
                  Category *
                </label>
                <select
                  required
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-slate-800 border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  disabled={status === "submitting"}
                >
                  <option value="general">General Inquiry</option>
                  <option value="services">Services Information</option>
                  <option value="partnership">School Partnership</option>
                  <option value="technical">Technical Support</option>
                  <option value="shop">Shop Inquiry</option>
                  <option value="feedback">Feedback</option>
                </select>
              </div>

              <div>
                <label className="block text-cyan-100 mb-2 font-semibold">
                  Subject *
                </label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-slate-800 border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  disabled={status === "submitting"}
                />
              </div>

              <div>
                <label className="block text-cyan-100 mb-2 font-semibold">
                  Message *
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-slate-800 border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 resize-none"
                  disabled={status === "submitting"}
                />
              </div>

              <div>
                <label className="block text-cyan-100 mb-2 font-semibold">
                  Preferred Contact Method
                </label>
                <div className="flex gap-4">
                  {(["email", "phone", "either"] as const).map((method) => (
                    <label
                      key={method}
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="preferredContact"
                        value={method}
                        checked={formData.preferredContact === method}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            preferredContact: e.target.value as
                              | "email"
                              | "phone"
                              | "either",
                          })
                        }
                        className="w-4 h-4 text-cyan-500"
                        disabled={status === "submitting"}
                      />
                      <span className="text-cyan-100 capitalize">{method}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-lg hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </button>

              <p className="text-xs text-cyan-100/60 text-center">
                By submitting this form, you agree to our privacy policy. We'll
                respond within 24-48 hours.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
