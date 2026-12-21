import { COMPARISON_ROWS } from '../data/vaptContent';

export default function AboutVaptSection() {
  return (
    <section id="about-vapt" className="border-b border-slate-800/80 bg-[#060B18] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wider text-cyan-400">
            Foundations · Assessment vs. Exploitation
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            What Is VAPT and Why Do Both Halves Matter?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Organizations often treat <strong className="font-semibold text-white">vulnerability assessment</strong> and{' '}
            <strong className="font-semibold text-white">penetration testing</strong> as interchangeable terms, yet each serves a distinct operational purpose. Combining them gives security teams both breadth across their entire technology estate and proof of real-world resilience.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <article className="rounded-xl border border-slate-800/80 bg-[#0A1224] p-6 sm:p-8">
            <p className="font-mono text-xs font-medium text-cyan-400">01 · Breadth &amp; Visibility</p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-white">
              Vulnerability Assessment
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              A vulnerability assessment systematically scans networks, servers, cloud workloads, and web applications to identify known security weaknesses—such as missing operating system patches, outdated third-party libraries, or weak encryption ciphers. Analysts review scanner output to remove false positives and prioritize remediation using standardized risk metrics like <strong className="font-medium text-slate-100">CVSS (Common Vulnerability Scoring System)</strong>.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" aria-hidden="true" />
                <span>Answers: “Where are our known weaknesses across all hosts and apps?”</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" aria-hidden="true" />
                <span>Establishes continuous hygiene and patch-tracking metrics over time.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" aria-hidden="true" />
                <span>Does not attempt to bypass controls or chain flaws together manually.</span>
              </li>
            </ul>
          </article>

          <article className="rounded-xl border border-slate-800/80 bg-[#0A1224] p-6 sm:p-8">
            <p className="font-mono text-xs font-medium text-blue-400">02 · Depth &amp; Validation</p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-white">
              Penetration Testing
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Penetration testing (often shortened to <strong className="font-medium text-slate-100">pentesting</strong>) is an authorized, simulated cyberattack conducted by human security specialists. Rather than stopping at a list of warnings, testers probe business logic, test authentication boundaries, and safely chain lower-risk flaws to verify whether an attacker could reach sensitive records or administrative privileges.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" aria-hidden="true" />
                <span>Answers: “Could a determined adversary actually breach our defenses?”</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" aria-hidden="true" />
                <span>Uncovers complex logic flaws and access-control gaps scanners miss.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" aria-hidden="true" />
                <span>Tests monitoring readiness—evaluating whether blue teams detect the simulation.</span>
              </li>
            </ul>
          </article>
        </div>

        {/* Comparison Table */}
        <div className="mt-12">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-display text-xl font-semibold text-white">
                Side-by-Side Comparison
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                How vulnerability assessment and penetration testing complement each other in a mature security program.
              </p>
            </div>
          </div>

          <div className="mt-5 overflow-x-auto rounded-xl border border-slate-800/80 bg-[#0A1224]">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-[#0E1830] text-xs font-semibold uppercase tracking-wider text-slate-300">
                  <th scope="col" className="px-5 py-4 w-1/5">Dimension</th>
                  <th scope="col" className="px-5 py-4 w-2/5 text-cyan-300">Vulnerability Assessment</th>
                  <th scope="col" className="px-5 py-4 w-2/5 text-blue-300">Penetration Testing</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.dimension} className="transition-colors hover:bg-slate-900/40">
                    <th scope="row" className="px-5 py-4 font-medium text-white align-top">
                      {row.dimension}
                    </th>
                    <td className="px-5 py-4 leading-relaxed text-slate-300 align-top">
                      {row.vulnerabilityAssessment}
                    </td>
                    <td className="px-5 py-4 leading-relaxed text-slate-300 align-top">
                      {row.penetrationTesting}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
