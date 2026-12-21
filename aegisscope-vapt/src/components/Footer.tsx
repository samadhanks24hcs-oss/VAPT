const CURRICULUM_LINKS = [
  { label: 'About VAPT', href: '#about-vapt' },
  { label: 'VAPT Tools', href: '#tools' },
  { label: '7-Step Methodology', href: '#methodology' },
  { label: 'Common Vulnerabilities', href: '#vulnerabilities' },
];

const GOVERNANCE_LINKS = [
  { label: 'Practical Labs & Case Studies', href: '#labs-ethics' },
  { label: 'Ethical Hacking Principles', href: '#ethical-hacking' },
  { label: 'Compliance Frameworks', href: '#compliance' },
  { label: 'FAQ & Contact', href: '#faq' },
];

const REFERENCE_LINKS = [
  { label: 'OWASP Top 10 Reference', href: 'https://owasp.org/www-project-top-ten/' },
  { label: 'NIST SP 800-115 Guide', href: 'https://csrc.nist.gov/publications/detail/sp/800-115/final' },
  { label: 'FIRST CVSS Specification', href: 'https://www.first.org/cvss/' },
  { label: 'OWASP Juice Shop Lab', href: 'https://owasp.org/www-project-juice-shop/' },
];

export default function Footer() {
  return (
    <footer className="bg-[#050914] py-12 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-slate-800/80 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#top" className="font-display text-lg font-bold tracking-tight text-white">
              AegisScope
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              An educational reference for cybersecurity students, ethical hackers, and engineering
              teams practicing Vulnerability Assessment and Penetration Testing responsibly.
            </p>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-slate-500">
              Educational Notice: Only perform security scanning or exploitation on systems you own
              or have explicit written authorization to test.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
              Curriculum
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              {CURRICULUM_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-cyan-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
              Governance
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              {GOVERNANCE_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-cyan-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
              Authoritative Standards
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              {REFERENCE_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-cyan-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} AegisScope VAPT Educational Platform.</p>
          <p>Static client-side application ready for GitHub Pages deployment.</p>
        </div>
      </div>
    </footer>
  );
}
