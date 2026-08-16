import React, { useState } from 'react';
import { Mail, MessageSquare, Phone, MapPin, Send, Instagram, Linkedin, Youtube, Twitter, CheckCircle2, HelpCircle } from 'lucide-react';
import { CONTACT_INFO, SITE_CONFIG } from '../data/siteData';
import { ContactStrip } from '../components/ContactStrip';

interface ContactPageProps {
  onNavigate: (path: string) => void;
  onToast: (msg: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate, onToast }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Query');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      onToast('Please fill out all required fields');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      setName('');
      setEmail('');
      setMessage('');
      onToast('Message received! Our editorial desk will reply shortly.');
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] dark:bg-[#121212] text-[#171717] dark:text-zinc-100 transition-colors">
      
      {/* Header */}
      <section className="pt-12 pb-14 sm:pt-16 sm:pb-20 border-b border-zinc-200 dark:border-zinc-800 bg-linear-to-b from-amber-500/10 via-[#FAF7F0] to-[#FAF7F0] dark:from-amber-950/20 dark:via-[#121212] dark:to-[#121212]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 text-amber-900 dark:text-amber-300 text-xs sm:text-sm font-semibold tracking-wide font-sans-modern mb-6 shadow-2xs">
            <Mail className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>Connect with the Editorial Desk</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-serif-editorial text-[#171717] dark:text-zinc-50 tracking-tight max-w-3xl mx-auto">
            Get In Touch
          </h1>

          <p className="mt-4 text-lg sm:text-xl text-zinc-600 dark:text-zinc-300 font-sans-modern max-w-xl mx-auto font-medium">
            Have a story lead, ad satire tip, philosophical query, or editorial inquiry?
          </p>
        </div>
      </section>

      {/* Main Grid: Contact Cards + Interactive Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white dark:bg-[#1C1C1E] rounded-3xl p-6 sm:p-8 border border-zinc-200/80 dark:border-zinc-800 shadow-md">
              <h2 className="text-xl font-bold font-serif-editorial text-zinc-900 dark:text-zinc-50 mb-6">
                Direct Channels
              </h2>

              <div className="space-y-4 font-sans-modern">
                {/* Email */}
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 hover:bg-amber-500/10 dark:hover:bg-amber-500/10 border border-zinc-200/80 dark:border-zinc-800 transition-all group"
                >
                  <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400 group-hover:bg-amber-500 group-hover:text-zinc-950 transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">
                      Editorial Email
                    </span>
                    <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                      {CONTACT_INFO.email}
                    </span>
                    <span className="text-[11px] text-zinc-500 block mt-0.5">
                      Response time: Within 24 hours
                    </span>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href={CONTACT_INFO.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 hover:bg-emerald-500/10 dark:hover:bg-emerald-500/10 border border-zinc-200/80 dark:border-zinc-800 transition-all group"
                >
                  <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">
                      WhatsApp Direct Desk
                    </span>
                    <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {CONTACT_INFO.whatsappNumber}
                    </span>
                    <span className="text-[11px] text-zinc-500 block mt-0.5">
                      Click to start instant WhatsApp chat
                    </span>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/[^0-9+]/g, '')}`}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-800 transition-all group"
                >
                  <div className="p-2.5 rounded-xl bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">
                      Editorial Line
                    </span>
                    <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                      {CONTACT_INFO.phone}
                    </span>
                    <span className="text-[11px] text-zinc-500 block mt-0.5">
                      Mon–Fri: 10:00 AM – 6:00 PM IST
                    </span>
                  </div>
                </a>

                {/* Locations */}
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
                  <div className="p-2.5 rounded-xl bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">
                      Editorial Hubs
                    </span>
                    <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                      {CONTACT_INFO.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="mt-6 pt-6 border-t border-zinc-100 dark:border-zinc-800">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 block mb-3 font-sans-modern">
                  Follow & Engage on Social
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={CONTACT_INFO.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:text-pink-500 hover:bg-pink-500/10 transition-colors"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a
                    href={CONTACT_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:text-blue-500 hover:bg-blue-500/10 transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href={CONTACT_INFO.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:text-red-500 hover:bg-red-500/10 transition-colors"
                    aria-label="YouTube"
                  >
                    <Youtube className="w-5 h-5" />
                  </a>
                  <a
                    href={CONTACT_INFO.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:text-sky-500 hover:bg-sky-500/10 transition-colors"
                    aria-label="Twitter / X"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Query Form */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-[#1C1C1E] rounded-3xl p-6 sm:p-10 border border-zinc-200/80 dark:border-zinc-800 shadow-md">
              <h2 className="text-2xl font-bold font-serif-editorial text-zinc-900 dark:text-zinc-50 mb-2">
                Send a Message to Our Editors
              </h2>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-sans-modern mb-8">
                Whether you're pitching a thoughtful op-ed, reporting a billboard disaster, or sharing feedback.
              </p>

              {sent ? (
                <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3 animate-in zoom-in-95">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                  <h3 className="text-xl font-bold font-serif-editorial text-zinc-900 dark:text-zinc-100">
                    Message Successfully Dispatched!
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 font-sans-modern max-w-md mx-auto">
                    Thank you for reaching out. A member of the editorial desk will review your inquiry and follow up via email.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-4 px-5 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1.5 font-sans-modern">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rohan Varma"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-[#FAF7F0]/60 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 outline-hidden focus:border-amber-500 font-sans-modern"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1.5 font-sans-modern">
                        Your Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. rohan@domain.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-[#FAF7F0]/60 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 outline-hidden focus:border-amber-500 font-sans-modern"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1.5 font-sans-modern">
                      Subject / Inquiry Type *
                    </label>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-[#FAF7F0]/60 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-zinc-100 outline-hidden focus:border-amber-500 font-sans-modern"
                    >
                      <option>General Query / Feedback</option>
                      <option>Editorial Story Pitch (Spirituality / Politics)</option>
                      <option>Mad Advertising Satire / Meme Submission</option>
                      <option>Media Partnership & Brand Collaboration</option>
                      <option>Letters to the Editor</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1.5 font-sans-modern">
                      Your Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Share details of your inquiry, article pitch, or tip..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-[#FAF7F0]/60 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 outline-hidden focus:border-amber-500 font-sans-modern resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-zinc-950 font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2 font-sans-modern disabled:opacity-50 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{loading ? 'Transmitting...' : 'Send Message'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="border-t border-zinc-200 dark:border-zinc-800 pt-12">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 font-sans-modern mb-2">
            <HelpCircle className="w-4 h-4" />
            <span>Frequently Asked Questions</span>
          </div>
          <h3 className="text-2xl font-bold font-serif-editorial text-zinc-900 dark:text-zinc-50 mb-6">
            Contributing & Publishing
          </h3>

          <div className="space-y-4 font-sans-modern text-sm">
            <div className="p-5 rounded-2xl bg-white dark:bg-[#1C1C1E] border border-zinc-200/80 dark:border-zinc-800">
              <h4 className="font-bold text-zinc-900 dark:text-zinc-100 mb-1">
                How do I pitch an article for Spirituality or Politics?
              </h4>
              <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm leading-relaxed">
                Send a 200-word synopsis along with links to your previous writing using the form above or via email to <strong className="text-amber-600">{CONTACT_INFO.email}</strong>. We review pitches every Tuesday.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-[#1C1C1E] border border-zinc-200/80 dark:border-zinc-800">
              <h4 className="font-bold text-zinc-900 dark:text-zinc-100 mb-1">
                Can I submit billboards or hilarious ads anonymously?
              </h4>
              <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm leading-relaxed">
                Absolutely. You can drop photos or descriptions directly via WhatsApp at <strong>{CONTACT_INFO.whatsappNumber}</strong> or through our Mad Advertising submission tool.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Strip */}
      <ContactStrip onNavigate={onNavigate} />

    </div>
  );
};
