import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search, ShieldAlert, Terminal } from 'lucide-react';
import { VAPT_TOOLS, type VaptTool } from '../data/vaptContent';

const TOOL_CATEGORIES: Array<'All Tools' | VaptTool['category']> = [
  'All Tools',
  'Operating System',
  'Network Scanner',
  'Web Proxy',
  'Vulnerability Scanner',
  'Exploitation Framework',
];

export default function ToolsSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All Tools' | VaptTool['category']>('All Tools');
  const [expandedIds, setExpandedIds] = useState<string[]>(['kali-linux', 'nmap']);

  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return VAPT_TOOLS.filter((tool) => {
      const matchesCategory = activeCategory === 'All Tools' || tool.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q) ||
        tool.summary.toLowerCase().includes(q) ||
        tool.purpose.toLowerCase().includes(q) ||
        tool.practicalApplications.some((app) => app.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, activeCategory]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="tools" className="border-b border-slate-800/80 bg-[#080F20] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-cyan-400">
              Security Workbench · Core VAPT Stack
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Essential VAPT Tools and Practical Applications
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Professionals rely on specialized utilities across operating systems, network mapping,
              web traffic inspection, vulnerability scanning, and controlled validation. Filter or
              expand any tool below to inspect authorized lab workflows.
            </p>
          </div>

          <div className="w-full lg:w-80">
            <label htmlFor="tool-search" className="sr-only">
              Search VAPT tools
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="tool-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tools, scanners, proxies..."
                className="h-11 w-full rounded-lg border border-slate-700/90 bg-[#060B18] pl-10 pr-4 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25"
              />
            </div>
          </div>
        </div>

        {/* Interactive filter bar (functional buttons) */}
        <div
          role="group"
          aria-label="Filter VAPT tools by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {TOOL_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`min-h-10 rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  active
                    ? 'border-cyan-400/80 bg-cyan-500/15 text-cyan-200'
                    : 'border-slate-800 bg-[#0B1428] text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {filteredTools.length === 0 ? (
          <div className="mt-8 rounded-xl border border-slate-800 bg-[#0A1224] p-8 text-center">
            <p className="text-base font-medium text-slate-200">
              No VAPT tools matched your current filter.
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Try clearing your search query or switching back to All Tools.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All Tools');
              }}
              className="mt-4 inline-flex min-h-10 items-center rounded-lg border border-cyan-500/50 px-4 py-2 text-xs font-medium text-cyan-300 hover:bg-cyan-500/10"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {filteredTools.map((tool) => {
              const isExpanded = expandedIds.includes(tool.id);
              return (
                <article
                  key={tool.id}
                  className="rounded-xl border border-slate-800/80 bg-[#0A1224] transition-colors duration-150 hover:border-slate-700"
                >
                  <div className="p-5 sm:p-6">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                          <span className="font-medium text-cyan-400">{tool.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{tool.license}</span>
                        </div>
                        <h3 className="font-display text-xl font-semibold text-white">
                          {tool.name}
                        </h3>
                        <p className="max-w-3xl text-sm leading-relaxed text-slate-300">
                          {tool.summary}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleExpand(tool.id)}
                        aria-expanded={isExpanded}
                        aria-controls={`tool-details-${tool.id}`}
                        className="inline-flex min-h-11 items-center gap-2 self-start rounded-lg border border-slate-700/90 bg-[#0F1930] px-4 py-2 text-xs font-semibold text-slate-100 whitespace-nowrap shrink-0 transition-colors hover:border-cyan-400/60 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                      >
                        {isExpanded ? 'Hide Details' : 'Inspect Details'}
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    {isExpanded && (
                      <div
                        id={`tool-details-${tool.id}`}
                        className="mt-6 grid gap-6 border-t border-slate-800/80 pt-6 lg:grid-cols-12"
                      >
                        <div className="space-y-4 lg:col-span-7">
                          <div>
                            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                              Primary Purpose
                            </h4>
                            <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                              {tool.purpose}
                            </p>
                          </div>

                          <div>
                            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                              Practical Applications
                            </h4>
                            <ul className="mt-2 space-y-2 text-sm text-slate-300">
                              {tool.practicalApplications.map((application) => (
                                <li key={application} className="flex items-start gap-2.5">
                                  <span
                                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"
                                    aria-hidden="true"
                                  />
                                  <span>{application}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="space-y-4 lg:col-span-5">
                          <div className="rounded-lg border border-slate-800 bg-[#060B18] p-4">
                            <div className="flex items-center gap-2 text-xs font-medium text-cyan-300">
                              <Terminal className="h-4 w-4 shrink-0" aria-hidden="true" />
                              <span>{tool.authorizedExampleTitle}</span>
                            </div>
                            <pre className="mt-3 overflow-x-auto font-mono text-xs leading-relaxed text-slate-200">
                              <code>{tool.authorizedExampleCode}</code>
                            </pre>
                          </div>

                          <div className="flex items-start gap-2.5 rounded-lg border border-amber-500/25 bg-amber-500/5 p-3.5 text-xs leading-relaxed text-amber-200/90">
                            <ShieldAlert
                              className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                              aria-hidden="true"
                            />
                            <span>{tool.safetyNote}</span>
                          </div>
                        </div>
                      </div>
                    )}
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
