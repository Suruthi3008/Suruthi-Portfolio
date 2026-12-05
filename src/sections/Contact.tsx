import { useState } from 'react';
import { Check, Copy, Download, Github, Linkedin, Mail, Phone } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { profile } from '../data/portfolio';

interface CopyButtonProps {
  value: string;
  label: string;
}

/** Copies a value to the clipboard. Works even when no mail or phone app is set up. */
function CopyButton({ value, label }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Clipboard API can be blocked in some browsers or iframes; fall back to a temporary textarea.
      const area = document.createElement('textarea');
      area.value = value;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${label}`}
      className="inline-flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-xs text-slate-300 transition-colors hover:border-accent/60 hover:text-accent"
    >
      {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
}

// Plain anchors (not the Button component) so mailto: and tel: always work.
export default function Contact() {
  const mailHref = `mailto:${profile.email}?subject=${encodeURIComponent('Opportunity from your portfolio')}`;
  const phoneHref = `tel:${profile.phoneTel}`;

  return (
    <section id="contact" className="section-wrap">
      <SectionHeading eyebrow="07 / Contact" title="Have an Interesting Idea? Let's Build It Together." description={profile.contactIntro} />

      <Reveal className="glass relative overflow-hidden rounded-3xl p-8 sm:p-12">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />

        <div className="relative grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="space-y-8">
            {/* Email */}
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-slate-500">Email</p>
              <a href={mailHref} className="mt-2 flex items-center gap-3 break-all text-xl font-semibold text-white hover:text-accent sm:text-2xl">
                <Mail size={22} className="shrink-0 text-accent" aria-hidden="true" />
                {profile.email}
              </a>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={mailHref}
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:bg-cyan-300 hover:shadow-glow"
                >
                  <Mail size={16} aria-hidden="true" /> Email Me
                </a>
                <CopyButton value={profile.email} label="email address" />
              </div>
            </div>

            {/* Phone */}
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-slate-500">Phone</p>
              <a href={phoneHref} className="mt-2 flex items-center gap-3 text-xl font-semibold text-white hover:text-accent sm:text-2xl">
                <Phone size={22} className="shrink-0 text-accent" aria-hidden="true" />
                {profile.phone}
              </a>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={phoneHref}
                  className="glass inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-slate-100 transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
                >
                  <Phone size={16} aria-hidden="true" /> Call Me
                </a>
                <CopyButton value={profile.phone} label="phone number" />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-wider text-slate-500">Connect & Credentials</p>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="glass flex items-center gap-3 rounded-xl px-5 py-4 transition-colors hover:border-accent/60 hover:text-accent">
              <Linkedin size={18} aria-hidden="true" /> LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="glass flex items-center gap-3 rounded-xl px-5 py-4 transition-colors hover:border-accent/60 hover:text-accent">
              <Github size={18} aria-hidden="true" /> GitHub
            </a>
            <a href={profile.resumeUrl} download className="glass flex items-center gap-3 rounded-xl px-5 py-4 transition-colors hover:border-accent/60 hover:text-accent">
              <Download size={18} aria-hidden="true" /> Download Resume (PDF)
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
