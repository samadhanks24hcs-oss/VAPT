import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import heroVaptImg from '../assets/images/hero_vapt_architecture_1797079982357.jpg';

const HERO_PILLARS = [
  {
    index: '01',
    title: 'Broad Surface Discovery',
    detail: 'Systematic asset mapping across networks, APIs, cloud buckets, and web applications.',
  },
  {
    index: '02',
    title: 'Controlled Exploitation',
    detail: 'Authorized simulation of real attack paths without disrupting production uptime.',
  },
  {
    index: '03',
    title: 'Contextual Risk Ranking',
    detail: 'Prioritizes findings by business impact and exploitability rather than raw scanner counts.',
  },
  {
    index: '04',
    title: 'Verified Remediation',
    detail: 'Code-level fix guidance followed by formal retesting to confirm vulnerability closure.',
  },
];

export default function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-800/80 bg-gradient-to-b from-[#060B18] via-[#091226] to-[#060B18]"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="text-xs font-medium tracking-wider text-cyan-400">
              Cybersecurity Education · Authorized Security Testing
            </p>

            <h1 className="mt-4 max-w-2xl font-display text-[clamp(2.25rem,4vw,3.6rem)] font-bold leading-[1.08] tracking-tight text-white">
              Vulnerability Assessment and Penetration Testing Explained
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Vulnerability Assessment and Penetration Testing (VAPT) combines systematic weakness
              discovery with controlled, authorized attack simulation. Together, they help security
              teams, developers, and students understand how real threats emerge—and how to close
              them before adversaries do.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#methodology"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                Explore 7-Step Methodology
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#tools"
                className="inline-flex min-h-11 items-center rounded-lg border border-slate-700 bg-slate-900/60 px-5 py-2.5 text-sm font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-cyan-500/60 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                Browse VAPT Tools
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-xl border border-slate-800/90 bg-[#081022]">
              {!imgError ? (
                <img
                  src={heroVaptImg}
                  alt="Isometric enterprise network perimeter and security testing architecture blueprint"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0A162E] to-[#060B18] p-8 text-center">
                  <ShieldCheck className="h-12 w-12 text-cyan-400" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold text-slate-200">
                    Multi-Layered VAPT Defense Architecture
                  </p>
                  <p className="max-w-sm text-sm text-slate-400">
                    Perimeter inspection, application testing, and internal segmentation verification.
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060B18]/70 via-transparent to-transparent"
              />
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column overview strip below hero split */}
        <div className="mt-12 grid divide-y divide-slate-800/80 rounded-xl border border-slate-800/80 bg-[#0A1224]/80 md:grid-cols-4 md:divide-x md:divide-y-0">
          {HERO_PILLARS.map((pillar) => (
            <div key={pillar.index} className="p-5 sm:p-6">
              <p className="font-mono text-xs font-medium tabular-nums text-cyan-400">
                {pillar.index}
              </p>
              <h2 className="mt-2 font-display text-base font-semibold text-white">
                {pillar.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
