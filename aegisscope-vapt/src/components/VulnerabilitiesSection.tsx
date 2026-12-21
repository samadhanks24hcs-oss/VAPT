import { useMemo, useState } from 'react';
import { AlertTriangle, Check, Search, Shield } from 'lucide-react';
import { COMMON_VULNERABILITIES, type VulnerabilityItem } from '../data/vaptContent';

const VULN_DOMAINS: Array<'All' | VulnerabilityItem['domain']> = [
  'All',
  'Injection & Client',
  'Identity & Access',
  'Configuration & Stack',
];

export default function VulnerabilitiesSection() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDomain, setSelectedDomain] = useState<'All' | VulnerabilityItem['domain']>('All');
  const [codeModeById, setCodeModeById] = useState<Record<string, 'vulnerable' | 'secure'>>({});

  const filteredVulnerabilities = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return COMMON_VULNERABILITIES.filter((item) => {
      const matchesDomain = selectedDomain === 'All' || item.domain === selectedDomain;
      if (!matchesDomain) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.plainDefinition.toLowerCase().includes(q) ||
        item.practicalScenario.toLowerCase().includes(q) ||
        item.remediationSteps.some((step) => step.toLowerCase().includes(q))
      );
    });
  }, [searchTerm, selectedDomain]);

  const setCardMode = (id: string, mode: 'vulnerable' | 'secure') => {
    setCodeModeById((prev) => ({ ...prev, [id]: mode }));
  };

  return (
    <section
      id="vulnerabilities"
      className="border-b border-slate-800/80 bg-[#080F20] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-cyan-400">
              Threat Knowledge Base · Common Findings
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Common Vulnerabilities and Defensive Remediation
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Understanding why security flaws occur is the fastest path to preventing them. Explore
              six recurring vulnerability classes, compare vulnerable code against secure patterns,
              and review practical hardening controls.
            </p>
          </div>

          <div className="w-full lg:w-80">
            <label htmlFor="vuln-search" className="sr-only">
              Search common vulnerabilities
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="vuln-search"
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search SQLi, XSS, auth, patching..."
                className="h-11 w-full rounded-lg border border-slate-700/90 bg-[#060B18] pl-10 pr-4 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25"
              />
            </div>
          </div>
        </div>

        {/* Filter segmented controls */}
        <div
          role="group"
          aria-label="Filter vulnerabilities by domain"
          className="mt-8 flex flex-wrap gap-2"
        >
          {VULN_DOMAINS.map((domain) => {
            const active = selectedDomain === domain;
            return (
              <button
                key={domain}
                type="button"
                onClick={() => setSelectedDomain(domain)}
                className={`min-h-10 rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  active
                    ? 'border-cyan-400/80 bg-cyan-500/15 text-cyan-200'
                    : 'border-slate-800 bg-[#0B1428] text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                {domain}
              </button>
            );
          })}
        </div>

        {filteredVulnerabilities.length === 0 ? (
          <div className="mt-8 rounded-xl border border-slate-800 bg-[#0A1224] p-8 text-center">
            <p className="text-base font-medium text-slate-200">
              No vulnerabilities matched your search criteria.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setSelectedDomain('All');
              }}
              className="mt-4 inline-flex min-h-10 items-center rounded-lg border border-cyan-500/50 px-4 py-2 text-xs font-medium text-cyan-300 hover:bg-cyan-500/10"
            >
              Show All Vulnerabilities
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {filteredVulnerabilities.map((vuln) => {
              const mode = codeModeById[vuln.id] ?? 'secure';
              const isCritical = vuln.severityLabel === 'Critical Risk';
              return (
                <article
                  key={vuln.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-800/80 bg-[#0A1224] p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-medium text-cyan-400">{vuln.domain}</span>
                      <span aria-hidden="true" className="text-slate-600">
                        ·
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 font-medium ${
                          isCritical ? 'text-amber-300' : 'text-blue-300'
                        }`}
                      >
                        <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                        {vuln.severityLabel}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-semibold text-white">
                      {vuln.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {vuln.plainDefinition}
                    </p>

                    <div className="mt-4 rounded-lg border border-slate-800/90 bg-[#070E1D] p-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Relatable Scenario
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                        {vuln.practicalScenario}
                      </p>
                    </div>

                    {/* Interactive Code Comparison Toggle */}
                    <div className="mt-5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-medium text-slate-400">
                          Implementation Pattern
                        </span>
                        <div className="inline-flex rounded-lg border border-slate-800 bg-[#060B18] p-0.5">
                          <button
                            type="button"
                            onClick={() => setCardMode(vuln.id, 'vulnerable')}
                            className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                              mode === 'vulnerable'
                                ? 'bg-amber-500/20 text-amber-200'
                                : 'text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            Vulnerable
                          </button>
                          <button
                            type="button"
                            onClick={() => setCardMode(vuln.id, 'secure')}
                            className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                              mode === 'secure'
                                ? 'bg-cyan-500/20 text-cyan-200'
                                : 'text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            Recommended Fix
                          </button>
                        </div>
                      </div>

                      <pre className="mt-2.5 overflow-x-auto rounded-lg border border-slate-800 bg-[#050914] p-3.5 font-mono text-xs leading-relaxed text-slate-200">
                        <code>
                          {mode === 'vulnerable' ? vuln.vulnerablePattern : vuln.securePattern}
                        </code>
                      </pre>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-slate-800/80 pt-4">
                    <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                      <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                      Security Recommendations
                    </p>
                    <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      {vuln.remediationSteps.map((step) => (
                        <li key={step} className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400"
                            aria-hidden="true"
                          />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
