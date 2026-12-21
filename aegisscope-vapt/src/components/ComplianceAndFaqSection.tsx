import { useState } from 'react';
import { ChevronDown, ChevronUp, Landmark } from 'lucide-react';
import { COMPLIANCE_FRAMEWORKS, FAQ_ITEMS } from '../data/vaptContent';

export default function ComplianceAndFaqSection() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section id="compliance" className="border-b border-slate-800/80 bg-[#080F20] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-cyan-400">
            <Landmark className="h-4 w-4" aria-hidden="true" />
            <span>Governance &amp; Standards · Regulatory Alignment</span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            How VAPT Supports Global Security Compliance
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Beyond preventing technical breaches, regular vulnerability assessments and penetration
            tests provide auditable evidence required by international security frameworks and privacy
            regulations.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {COMPLIANCE_FRAMEWORKS.map((fw) => (
            <article
              key={fw.id}
              className="rounded-xl border border-slate-800/80 bg-[#0A1224] p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                <span className="font-medium text-cyan-400">{fw.jurisdiction}</span>
                <span aria-hidden="true">·</span>
                <span>{fw.fullName}</span>
              </div>

              <h3 className="mt-2 font-display text-2xl font-bold text-white">{fw.name}</h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-300">{fw.vaptMandate}</p>

              <ul className="mt-5 space-y-2 border-t border-slate-800/80 pt-4 text-sm text-slate-300">
                {fw.practicalAlignment.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Interactive FAQ Accordion */}
        <div id="faq" className="mt-20 border-t border-slate-800/80 pt-16">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-cyan-400">
              Frequently Asked Questions
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white">
              Common Questions About VAPT
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Quick answers for engineering leaders, compliance teams, and students starting out in
              security testing.
            </p>
          </div>

          <div className="mt-8 divide-y divide-slate-800/80 overflow-hidden rounded-xl border border-slate-800/80 bg-[#0A1224]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${item.id}`}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-slate-900/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400"
                  >
                    <span className="font-display text-base font-semibold text-white sm:text-lg">
                      {item.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5 shrink-0 text-cyan-400" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
                    )}
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-answer-${item.id}`}
                      className="border-t border-slate-800/60 bg-[#070E1E] px-6 py-5 text-sm leading-relaxed text-slate-300 sm:text-base"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
