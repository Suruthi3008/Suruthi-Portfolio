import { motion } from 'framer-motion';
import { ArrowDown, Download, Mail, MapPin, Sparkles } from 'lucide-react';
import Button from '../components/Button';
import { profile } from '../data/portfolio';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
};

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-28">
      {/* Ambient background glow */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 h-[480px] w-[480px] rounded-full bg-accent/20 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -right-20 h-[420px] w-[420px] rounded-full bg-accent2/20 blur-3xl" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.span
            variants={item}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-accent"
          >
            <Sparkles size={14} aria-hidden="true" /> {profile.title}
          </motion.span>

          <motion.h1 variants={item} className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            <span className="gradient-text">{profile.name}</span>
          </motion.h1>

          <motion.p variants={item} className="mt-4 text-2xl font-semibold leading-snug text-slate-100 sm:text-3xl">
            {profile.headline}
          </motion.p>

          <motion.p variants={item} className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {profile.intro}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-4">
            <Button href="#projects" icon={<ArrowDown size={16} aria-hidden="true" />}>
              View Projects
            </Button>
            <Button href={`mailto:${profile.email}`} variant="secondary" icon={<Mail size={16} aria-hidden="true" />}>
              Contact Me
            </Button>
            <Button href={profile.resumeUrl} download variant="secondary" icon={<Download size={16} aria-hidden="true" />}>
              Resume
            </Button>
          </motion.div>

          <motion.p variants={item} className="mt-8 flex items-center gap-2 text-sm text-slate-500">
            <MapPin size={16} aria-hidden="true" /> {profile.location}
          </motion.p>
        </motion.div>

        {/* Right visual: glass card with telemetry-style badges, mirrors the Figma centerpiece */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="glass relative aspect-[4/5] overflow-hidden rounded-3xl p-8 shadow-glow">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-transparent to-accent2/30" />
            <div className="relative flex h-full flex-col">
              <div>
                <p className="font-mono text-xs text-accent">$ whoami</p>
                <p className="mt-3 text-3xl font-bold text-white">{profile.name}</p>
                <p className="mt-2 text-sm text-slate-400">Backend APIs · Full-Stack · AI-enabled apps</p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3">
                {profile.heroStats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-line bg-ink/50 p-4">
                    <p className="text-2xl font-bold text-accent">{stat.value}</p>
                    <p className="mt-1 text-xs leading-snug text-slate-400">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-auto space-y-3 pt-8 font-mono text-xs text-slate-300">
                <p className="text-slate-500">$ stack --list</p>
                <div className="flex flex-wrap gap-2">
                  {profile.heroBadges.map((badge) => (
                    <span key={badge} className="rounded-lg border border-line bg-ink/60 px-3 py-1.5 text-slate-200">
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="glass absolute -bottom-5 -left-4 rounded-xl px-4 py-2 text-xs text-slate-200 sm:-left-8"
          >
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
            Open to software engineering roles
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
