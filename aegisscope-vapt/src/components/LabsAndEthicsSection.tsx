import { useState } from 'react';
import { FlaskConical, Lock, Scale } from 'lucide-react';
import { CASE_STUDIES, ETHICS_PILLARS, LAB_SCENARIOS } from '../data/vaptContent';
import labSandboxImg from '../assets/images/illustration_lab_sandbox_1797079983000.jpg';
import ethicalComplianceImg from '../assets/images/illustration_ethical_compliance_1797079983436.jpg';

export default function LabsAndEthicsSection() {
  const [labImgError, setLabImgError] = useState(false);
  const [ethicsImgError, setEthicsImgError] = useState(false);

  return (
    <section id="labs-ethics" className="border-b border-slate-800/80 bg-[#060B18] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Part 1: Practical Learning & Safe Labs */}
        <div className="grid items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-medium tracking-wider text-cyan-400">
              Practical Learning · Controlled Environments Only
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Safe Lab Practice and Case Studies
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Hands-on skill development belongs strictly inside isolated virtual networks or
              intentionally vulnerable training targets. Practicing in sandboxed labs lets students
              and security engineers observe how flaws behave and verify fixes without endangering
              live infrastructure.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[220px] overflow-hidden rounded-xl border border-slate-800/90 bg-[#0A1224]">
              {!labImgError ? (
                <img
                  src={labSandboxImg}
                  alt="Isolated virtual cybersecurity laboratory workstation and sandbox server rack"
                  referrerPolicy="no-referrer"
                  onError={() => setLabImgError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[220px] flex-col items-center justify-center gap-2 p-6 text-center">
                  <FlaskConical className="h-10 w-10 text-cyan-400" aria-hidden="true" />
                  <p className="font-display text-base font-semibold text-slate-200">
                    Isolated Virtual Training Sandbox
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Authorized Lab Scenarios */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {LAB_SCENARIOS.map((lab) => (
            <article
              key={lab.id}
              className="rounded-xl border border-slate-800/80 bg-[#0A1224] p-6 sm:p-7"
            >
              <p className="text-xs font-medium text-cyan-400">{lab.environment}</p>
              <h3 className="mt-2 font-display text-xl font-semibold text-white">{lab.title}</h3>
              <p className="mt-1 text-xs text-slate-400">Focus Area: {lab.focusArea}</p>

              <ol className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-300">
                {lab.walkthrough.map((step, index) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="font-mono text-xs font-semibold tabular-nums text-cyan-400 mt-1">
                      0{index + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-5 border-t border-slate-800/80 pt-4 text-xs leading-relaxed text-slate-200 sm:text-sm">
                <strong className="font-semibold text-cyan-300">Key Takeaway:</strong>{' '}
                {lab.keyTakeaway}
              </div>
            </article>
          ))}
        </div>

        {/* Realistic Case Studies */}
        <div className="mt-10">
          <h3 className="font-display text-xl font-semibold text-white">
            Applied Assessment Case Studies
          </h3>
          <div className="mt-5 grid gap-6 lg:grid-cols-2">
            {CASE_STUDIES.map((study) => (
              <article
                key={study.id}
                className="rounded-xl border border-slate-800/80 bg-[#091122] p-6"
              >
                <p className="text-xs font-medium text-blue-400">{study.sector}</p>
                <h4 className="mt-1.5 font-display text-lg font-semibold text-white">
                  {study.title}
                </h4>
                <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Challenge
                    </dt>
                    <dd className="mt-0.5 text-slate-300">{study.challenge}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Authorized Approach
                    </dt>
                    <dd className="mt-0.5 text-slate-300">{study.assessmentApproach}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                      Measured Outcome
                    </dt>
                    <dd className="mt-0.5 text-slate-200">{study.outcome}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>

        {/* Part 2: Ethical Hacking & Responsible Disclosure */}
        <div
          id="ethical-hacking"
          className="mt-20 grid items-stretch gap-10 border-t border-slate-800/80 pt-16 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[240px] overflow-hidden rounded-xl border border-slate-800/90 bg-[#0A1224]">
              {!ethicsImgError ? (
                <img
                  src={ethicalComplianceImg}
                  alt="Cryptographic vault lock representing legal authorization, ethical boundaries, and data governance"
                  referrerPolicy="no-referrer"
                  onError={() => setEthicsImgError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[240px] flex-col items-center justify-center gap-2 p-6 text-center">
                  <Lock className="h-10 w-10 text-cyan-400" aria-hidden="true" />
                  <p className="font-display text-base font-semibold text-slate-200">
                    Authorization &amp; Responsible Disclosure
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-cyan-400">
              <Scale className="h-4 w-4" aria-hidden="true" />
              <span>Ethical Hacking · Legal &amp; Professional Conduct</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Authorization, Ethics, and Responsible Disclosure
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Technical skill alone never defines a cybersecurity professional. What separates
              ethical security testing from unlawful intrusion is strict adherence to written
              permission, transparent reporting, and respect for user privacy.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {ETHICS_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-slate-800/80 bg-[#0A1224] p-5"
                >
                  <h3 className="font-display text-base font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{pillar.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
