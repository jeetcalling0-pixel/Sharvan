import React from 'react';
import { ShieldCheck, ArrowLeft } from 'lucide-react';
import { ContactStrip } from '../components/ContactStrip';
import { SITE_CONFIG, CONTACT_INFO } from '../data/siteData';

interface PrivacyPageProps {
  onNavigate: (path: string) => void;
}

export const PrivacyPage: React.FC<PrivacyPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#FAF7F0] dark:bg-[#121212] text-[#171717] dark:text-zinc-100 transition-colors">
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-10 pb-6">
        <button
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-zinc-600 dark:text-zinc-400 hover:text-amber-600 transition-colors font-sans-modern"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>
      </div>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-white dark:bg-[#1C1C1E] rounded-3xl p-8 sm:p-12 border border-zinc-200/80 dark:border-zinc-800 shadow-md">
          
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 font-sans-modern mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Reader Protection & Trust</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold font-serif-editorial text-zinc-900 dark:text-zinc-50 mb-2">
            Privacy Policy
          </h1>
          <p className="text-xs text-zinc-500 font-sans-modern mb-8">
            Last Updated: August 2026 • Effective for all readers of {SITE_CONFIG.brandName}
          </p>

          <div className="space-y-6 text-sm sm:text-base font-sans-modern text-zinc-700 dark:text-zinc-300 leading-relaxed">
            <section>
              <h2 className="text-xl font-bold font-serif-editorial text-zinc-900 dark:text-zinc-100 mb-2">
                1. Our Core Privacy Philosophy
              </h2>
              <p>
                At <strong>{SITE_CONFIG.brandName}</strong>, we respect your intellectual space and your personal data. We do not sell your personal data, profile your browsing for aggressive advertising networks, or store unnecessary private information.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold font-serif-editorial text-zinc-900 dark:text-zinc-100 mb-2">
                2. Information We Collect
              </h2>
              <ul className="list-disc pl-5 space-y-2 mt-2 text-sm">
                <li>
                  <strong>Voluntary Reader Information:</strong> Name and email provided when submitting comments, subscribing to our weekly newsletter, or contacting the editorial desk.
                </li>
                <li>
                  <strong>Local Storage Preferences:</strong> Your preferred theme (Dark/Light mode), bookmarked stories, and liked posts are stored locally on your device in your browser's <code className="bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded text-amber-700 dark:text-amber-300">localStorage</code>.
                </li>
                <li>
                  <strong>Anonymous Aggregated Analytics:</strong> Basic anonymous performance statistics to understand which stories resonate with our community.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold font-serif-editorial text-zinc-900 dark:text-zinc-100 mb-2">
                3. Newsletter Subscription & Unsubscribe
              </h2>
              <p>
                When you sign up for "Get the good stuff. Skip the noise," we use your email strictly to send editorial dispatches. You can unsubscribe at any moment with a single click.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold font-serif-editorial text-zinc-900 dark:text-zinc-100 mb-2">
                4. Contacting Our Data Desk
              </h2>
              <p>
                For any privacy questions or requests to remove your comments/email from our records, please reach out directly to <a href={`mailto:${CONTACT_INFO.email}`} className="text-amber-600 dark:text-amber-400 font-semibold underline">{CONTACT_INFO.email}</a>.
              </p>
            </section>
          </div>

        </div>
      </main>

      <ContactStrip onNavigate={onNavigate} />

    </div>
  );
};
