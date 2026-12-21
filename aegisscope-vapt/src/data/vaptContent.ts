export interface ComparisonRow {
  dimension: string;
  vulnerabilityAssessment: string;
  penetrationTesting: string;
}

export interface VaptTool {
  id: string;
  name: string;
  category: 'Operating System' | 'Web Proxy' | 'Network Scanner' | 'Vulnerability Scanner' | 'Exploitation Framework';
  license: string;
  summary: string;
  purpose: string;
  practicalApplications: string[];
  authorizedExampleTitle: string;
  authorizedExampleCode: string;
  safetyNote: string;
}

export interface MethodologyStage {
  step: number;
  title: string;
  shortTitle: string;
  objective: string;
  explanation: string;
  keyActivities: string[];
  deliverable: string;
}

export interface VulnerabilityItem {
  id: string;
  name: string;
  domain: 'Injection & Client' | 'Identity & Access' | 'Configuration & Stack';
  severityLabel: 'Critical Risk' | 'High Risk' | 'Medium–High Risk';
  plainDefinition: string;
  practicalScenario: string;
  vulnerablePattern: string;
  securePattern: string;
  remediationSteps: string[];
}

export interface LabScenario {
  id: string;
  title: string;
  environment: string;
  focusArea: string;
  walkthrough: string[];
  keyTakeaway: string;
}

export interface CaseStudy {
  id: string;
  sector: string;
  title: string;
  challenge: string;
  assessmentApproach: string;
  outcome: string;
}

export interface ComplianceFramework {
  id: string;
  name: string;
  fullName: string;
  jurisdiction: string;
  vaptMandate: string;
  practicalAlignment: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    dimension: 'Primary Objective',
    vulnerabilityAssessment:
      'Identify, catalog, and prioritize known weaknesses across networks, endpoints, and applications.',
    penetrationTesting:
      'Safely simulate real-world attack chains under strict authorization to verify whether flaws can be exploited.',
  },
  {
    dimension: 'Methodology & Depth',
    vulnerabilityAssessment:
      'Broad, largely automated scanning supplemented by configuration reviews to cover wide asset inventories.',
    penetrationTesting:
      'Targeted, manual-led investigation that chains multiple low-level findings into measurable business impact.',
  },
  {
    dimension: 'Impact Verification',
    vulnerabilityAssessment:
      'Reports potential exposures based on software signatures, version banners, and policy checks.',
    penetrationTesting:
      'Provides proof-of-concept evidence demonstrating actual data exposure or privilege escalation paths.',
  },
  {
    dimension: 'Recommended Cadence',
    vulnerabilityAssessment:
      'Continuous, weekly, or monthly scans—especially after major deployments or patch cycles.',
    penetrationTesting:
      'Annually, semi-annually, or prior to major product releases, infrastructure migrations, or audits.',
  },
  {
    dimension: 'Primary Deliverable',
    vulnerabilityAssessment:
      'Prioritized inventory of vulnerabilities ranked by severity scores and patch recommendations.',
    penetrationTesting:
      'Executive risk summary, reproducible attack narratives, evidence logs, and architectural fixes.',
  },
];

export const VAPT_TOOLS: VaptTool[] = [
  {
    id: 'kali-linux',
    name: 'Kali Linux',
    category: 'Operating System',
    license: 'Open Source',
    summary:
      'A specialized Debian-based Linux distribution maintained by OffSec, pre-configured with hundreds of security auditing, network analysis, and digital forensics utilities.',
    purpose:
      'Provides security analysts and students with a standardized, portable workspace containing vetted testing tools, custom kernel support for wireless analysis, and isolated lab compatibility.',
    practicalApplications: [
      'Running dedicated virtual machines (VirtualBox or VMware) inside isolated host-only lab networks.',
      'Orchestrating end-to-end assessment workflows from reconnaissance to documentation without dependency conflicts.',
      'Practicing defensive hardening and log analysis by pairing a Kali attacker VM with intentionally vulnerable lab targets.',
    ],
    authorizedExampleTitle: 'Verify installed security toolkit categories in an authorized lab VM',
    authorizedExampleCode: 'apt-cache search kali-tools- | head -n 10',
    safetyNote:
      'Deploy Kali Linux inside isolated virtual networks or authorized test ranges; never run active discovery modules on unapproved public networks.',
  },
  {
    id: 'nmap',
    name: 'Nmap (Network Mapper)',
    category: 'Network Scanner',
    license: 'Open Source',
    summary:
      'An industry-standard utility for host discovery, port scanning, service version detection, and operating system fingerprinting across IP networks.',
    purpose:
      'Maps the external or internal attack surface of an authorized environment so defenders know exactly which network ports and services are reachable.',
    practicalApplications: [
      'Auditing firewall rules by confirming that only intended ports (such as TCP 443) respond to external probes.',
      'Detecting legacy or unapproved services (such as unencrypted Telnet or exposed database ports) inside an internal VLAN.',
      'Using the Nmap Scripting Engine (NSE) in safe mode to check TLS cipher configurations and certificate expiration.',
    ],
    authorizedExampleTitle: 'Service version scan against a local lab target (192.168.56.101)',
    authorizedExampleCode: 'nmap -sV -sC -p 22,80,443 192.168.56.101',
    safetyNote:
      'Port scanning generates network traffic and triggers intrusion detection alerts; confirm target IP ranges against the signed scope document beforehand.',
  },
  {
    id: 'burp-suite',
    name: 'Burp Suite',
    category: 'Web Proxy',
    license: 'Community & Commercial',
    summary:
      'An integrated intercepting HTTP/HTTPS proxy and web application security workbench built by PortSwigger for inspecting browser-to-server traffic.',
    purpose:
      'Allows security testers to observe, pause, and modify web requests and responses in real time to uncover logic flaws, injection vectors, and broken access controls.',
    practicalApplications: [
      'Inspecting session cookies, JWT tokens, and Cross-Site Request Forgery (CSRF) protections during authentication flows.',
      'Using Repeater to test how an application API handles malformed parameters or unauthorized record IDs.',
      'Mapping every endpoint, API route, and hidden form field inside a local OWASP Juice Shop training instance.',
    ],
    authorizedExampleTitle: 'Safe HTTP request inspection checklist in Burp Repeater',
    authorizedExampleCode:
      'GET /api/v1/orders/1042 HTTP/1.1\nHost: lab.internal.local\nAuthorization: Bearer <sandbox_user_token>',
    safetyNote:
      'Always configure Burp Suite scope filters strictly to your authorized staging or local lab domain so third-party browser requests are excluded.',
  },
  {
    id: 'nessus',
    name: 'Tenable Nessus',
    category: 'Vulnerability Scanner',
    license: 'Essentials (Free Lab) & Commercial',
    summary:
      'A widely adopted automated vulnerability assessment scanner that evaluates hosts, operating systems, cloud configurations, and web servers against thousands of CVE plugins.',
    purpose:
      'Delivers repeatable, policy-driven vulnerability identification and compliance auditing across large infrastructure fleets with low operational overhead.',
    practicalApplications: [
      'Running credentialed host scans against staging servers to detect missing OS patches and outdated libraries.',
      'Validating configuration baselines against CIS Benchmarks and PCI DSS technical requirements.',
      'Tracking remediation progress across sprints by comparing baseline scan reports against post-patch verification scans.',
    ],
    authorizedExampleTitle: 'Recommended credentialed assessment workflow',
    authorizedExampleCode:
      'Policy: Basic Network Scan -> Target: 10.10.20.0/24 (Authorized Staging) -> Auth: Read-Only SSH Audit Key',
    safetyNote:
      'Disable potentially disruptive denial-of-service plugins when scanning sensitive production or legacy operational systems.',
  },
  {
    id: 'metasploit',
    name: 'Metasploit Framework',
    category: 'Exploitation Framework',
    license: 'Open Source & Pro',
    summary:
      'A modular penetration testing framework maintained by Rapid7 that provides verified exploit modules, auxiliary scanners, and post-exploitation validation utilities.',
    purpose:
      'Helps authorized testers validate whether a reported vulnerability is genuinely exploitable in the target environment and assess the resulting lateral risk.',
    practicalApplications: [
      'Using non-destructive auxiliary modules to confirm whether a service is vulnerable without altering system stability.',
      'Demonstrating the real impact of unpatched lab services (such as an outdated Samba or Apache version) during security training.',
      'Verifying that endpoint detection and response (EDR) alerts fire correctly during purple-team validation exercises.',
    ],
    authorizedExampleTitle: 'Non-destructive version check inside an isolated Metasploitable lab',
    authorizedExampleCode:
      'msfconsole -q\nuse auxiliary/scanner/http/http_version\nset RHOSTS 192.168.56.101\nrun',
    safetyNote:
      'Never deploy exploit payloads against production databases or unapproved hosts; obtain explicit written authorization specifying allowed exploitation boundaries.',
  },
];

export const METHODOLOGY_STAGES: MethodologyStage[] = [
  {
    step: 1,
    title: '01. Planning and Authorization',
    shortTitle: 'Planning & Auth',
    objective: 'Establish legal boundaries, testing scope, and emergency communication channels before touching any system.',
    explanation:
      'Every legitimate VAPT engagement begins with formal paperwork. Both the testing team and the system owner define which IP addresses, domains, APIs, and cloud accounts are in scope, alongside out-of-scope systems that must remain untouched.',
    keyActivities: [
      'Sign a Master Services Agreement (MSA), Non-Disclosure Agreement (NDA), and formal Authorization Letter.',
      'Define Rules of Engagement (RoE), including testing hours, allowed techniques, and emergency stop contacts.',
      'Confirm testing type: black-box (zero prior knowledge), gray-box (standard user credentials), or white-box (architecture docs and source code).',
    ],
    deliverable: 'Signed Rules of Engagement & Scope Authorization Matrix',
  },
  {
    step: 2,
    title: '02. Information Gathering',
    shortTitle: 'Info Gathering',
    objective: 'Map the digital footprint, exposed services, and technology stack of the authorized target.',
    explanation:
      'Also called reconnaissance, this phase builds an accurate inventory of public and internal assets. Passive techniques review DNS records, TLS certificates, and public metadata, while active discovery enumerates open ports and application routes.',
    keyActivities: [
      'Catalog subdomains, DNS entries, and TLS certificate transparency logs for authorized domains.',
      'Enumerate active network ports, web servers, frameworks, and API endpoints using tools such as Nmap and Burp Suite.',
      'Review public documentation or provided architecture diagrams to identify sensitive data flows.',
    ],
    deliverable: 'Asset Inventory & Attack Surface Map',
  },
  {
    step: 3,
    title: '03. Vulnerability Identification',
    shortTitle: 'Vuln Identification',
    objective: 'Detect potential software weaknesses, missing patches, and insecure configurations across the mapped surface.',
    explanation:
      'Analysts combine automated scanners like Nessus with manual inspection to uncover known CVEs (Common Vulnerabilities and Exposures), weak cryptographic ciphers, exposed administrative panels, and flawed business logic.',
    keyActivities: [
      'Execute credentialed and uncredentialed vulnerability scans aligned with the agreed scope.',
      'Audit HTTP headers, authentication mechanisms, session handling, and API input validation manually.',
      'Eliminate false positives by cross-checking scanner output against actual software configurations.',
    ],
    deliverable: 'Validated Candidate Vulnerability List',
  },
  {
    step: 4,
    title: '04. Controlled Security Testing',
    shortTitle: 'Controlled Testing',
    objective: 'Safely verify whether identified weaknesses can be exploited without disrupting system availability.',
    explanation:
      'Unlike automated scanning alone, controlled penetration testing tests whether chaining weaknesses creates a real security breach—for instance, combining a minor information leak with weak access control—while strictly avoiding destructive payloads.',
    keyActivities: [
      'Craft minimal, non-destructive proof-of-concept requests inside authorized windows.',
      'Test authorization boundaries between standard users, tenants, and administrative roles.',
      'Log every timestamped test action so system defenders can correlate findings with monitoring alerts.',
    ],
    deliverable: 'Timestamped Proof-of-Concept Evidence Log',
  },
  {
    step: 5,
    title: '05. Risk Assessment',
    shortTitle: 'Risk Assessment',
    objective: 'Translate technical flaws into clear business risk using likelihood, exploitability, and asset criticality.',
    explanation:
      'Not every technical finding carries equal urgency. A medium-severity bug on an internal sandbox differs vastly from an authentication flaw on a public payment portal. Scoring frameworks such as CVSS (Common Vulnerability Scoring System) are paired with business context.',
    keyActivities: [
      'Calculate technical severity using CVSS v3.1/v4.0 metrics alongside real-world exploitability.',
      'Evaluate data sensitivity (PII, payment records, intellectual property) exposed by each flaw.',
      'Rank findings into Critical, High, Medium, Low, and Informational remediation tiers.',
    ],
    deliverable: 'Prioritized Risk Matrix & Business Impact Rating',
  },
  {
    step: 6,
    title: '06. Reporting and Remediation',
    shortTitle: 'Reporting & Fix',
    objective: 'Equip leadership with strategic insight and give engineers actionable, code-level remediation steps.',
    explanation:
      'A high-value VAPT report serves two audiences: executives who need a clear risk overview, and developers or system administrators who need exact reproduction steps, affected endpoints, and secure implementation guidance.',
    keyActivities: [
      'Deliver an Executive Summary explaining overall security posture and systemic themes.',
      'Provide step-by-step reproduction instructions, sanitized screenshots, and recommended code/configuration patches.',
      'Hold a walkthrough call with engineering teams to clarify root causes and short-term mitigations.',
    ],
    deliverable: 'Executive & Technical VAPT Assessment Report',
  },
  {
    step: 7,
    title: '07. Retesting and Verification',
    shortTitle: 'Retesting & Verify',
    objective: 'Confirm that applied fixes completely close the original vulnerability without introducing regressions.',
    explanation:
      'Security testing is incomplete until fixes are verified. After engineers deploy patches or configuration changes, testers re-run the exact proof-of-concept checks and related edge cases to confirm closure.',
    keyActivities: [
      'Re-execute proof-of-concept tests against patched endpoints or hardened server configurations.',
      'Verify that fixes address the root cause across all similar routes, not just a single parameter.',
      'Issue an updated Letter of Attestation or Closure Report reflecting the remediated posture.',
    ],
    deliverable: 'Final Verification Report & Attestation Summary',
  },
];

export const COMMON_VULNERABILITIES: VulnerabilityItem[] = [
  {
    id: 'sql-injection',
    name: 'SQL Injection (SQLi)',
    domain: 'Injection & Client',
    severityLabel: 'Critical Risk',
    plainDefinition:
      'Occurs when untrusted user input is concatenated directly into a database query, allowing an attacker to alter query logic and read or modify restricted records.',
    practicalScenario:
      'A search field builds a raw SQL string from a URL parameter. Submitting special SQL syntax tricks the database into returning every user account instead of matching a single product name.',
    vulnerablePattern:
      'const query = "SELECT id, email FROM users WHERE username = \'" + req.query.user + "\'";\ndb.execute(query);',
    securePattern:
      'const query = "SELECT id, email FROM users WHERE username = ?";\ndb.execute(query, [req.query.user]);',
    remediationSteps: [
      'Use parameterized queries (prepared statements) or ORM bindings for every database call.',
      'Apply strict input type and length validation at API boundaries.',
      'Enforce the principle of least privilege on database service accounts.',
    ],
  },
  {
    id: 'xss',
    name: 'Cross-Site Scripting (XSS)',
    domain: 'Injection & Client',
    severityLabel: 'High Risk',
    plainDefinition:
      'Happens when an application renders unescaped user input inside a web page, enabling malicious JavaScript to execute inside another visitor’s browser.',
    practicalScenario:
      'A support forum saves a comment containing a script tag without output encoding. Whenever an administrator views that ticket, the script runs in their browser session.',
    vulnerablePattern:
      '<div class="comment" dangerouslySetInnerHTML={{ __html: userComment }} />',
    securePattern:
      '<div class="comment">{userComment}</div> // Automatic context-aware HTML escaping',
    remediationSteps: [
      'Apply context-aware output encoding (HTML, attribute, JavaScript, URL) before rendering dynamic data.',
      'Deploy a strict Content Security Policy (CSP) header restricting inline scripts.',
      'Mark sensitive session cookies with HttpOnly so client scripts cannot read them.',
    ],
  },
  {
    id: 'broken-authentication',
    name: 'Broken Authentication',
    domain: 'Identity & Access',
    severityLabel: 'Critical Risk',
    plainDefinition:
      'Weaknesses in login, password recovery, or session token management that allow unauthorized users to impersonate legitimate accounts.',
    practicalScenario:
      'A portal allows unlimited login attempts without rate limiting, accepts predictable 6-digit reset codes, and leaves old session tokens valid after a user logs out.',
    vulnerablePattern:
      '// No rate limiting, weak token entropy, missing server-side session invalidation on logout',
    securePattern:
      '// Argon2id password hashing + MFA + per-IP/account rate limits + server-side session revocation',
    remediationSteps: [
      'Enforce Multi-Factor Authentication (MFA), especially for administrative and privileged accounts.',
      'Implement adaptive rate limiting, account lockout policies, and strong password rules.',
      'Rotate session identifiers upon login and invalidate tokens server-side on logout.',
    ],
  },
  {
    id: 'security-misconfiguration',
    name: 'Security Misconfiguration',
    domain: 'Configuration & Stack',
    severityLabel: 'High Risk',
    plainDefinition:
      'Insecure default settings, verbose stack traces, open cloud storage buckets, unnecessary open ports, or missing HTTP security headers across servers and cloud services.',
    practicalScenario:
      'A staging API deployed to production leaves debug mode enabled, returning full database connection strings and framework versions inside HTTP 500 error responses.',
    vulnerablePattern:
      'DEBUG=true\nAccess-Control-Allow-Origin: *\n// Detailed stack traces returned to public clients',
    securePattern:
      'DEBUG=false\nStrict-Transport-Security: max-age=31536000; includeSubDomains\n// Generic error ID logged internally',
    remediationSteps: [
      'Automate server and cloud hardening using repeatable Infrastructure-as-Code templates.',
      'Disable debug endpoints, directory listings, and default vendor credentials before deployment.',
      'Configure security headers (HSTS, X-Content-Type-Options, CSP) and audit cloud IAM permissions regularly.',
    ],
  },
  {
    id: 'insecure-access-control',
    name: 'Insecure Access Control (IDOR / BOLA)',
    domain: 'Identity & Access',
    severityLabel: 'Critical Risk',
    plainDefinition:
      'Failure to verify that an authenticated user actually owns or has permission to access a requested resource or perform a privileged action.',
    practicalScenario:
      'An authenticated user views their invoice at /api/invoices/5012, changes the ID in the URL to /api/invoices/5013, and downloads another customer’s financial statement.',
    vulnerablePattern:
      'app.get("/api/invoices/:id", requireLogin, (req, res) => {\n  return db.findInvoiceById(req.params.id);\n});',
    securePattern:
      'app.get("/api/invoices/:id", requireLogin, (req, res) => {\n  return db.findInvoiceByIdAndOwner(req.params.id, req.user.id);\n});',
    remediationSteps: [
      'Enforce object-level authorization checks on every server endpoint using the authenticated user’s session identity.',
      'Deny access by default when explicit role or ownership policies do not match.',
      'Write automated authorization integration tests covering horizontal and vertical privilege boundaries.',
    ],
  },
  {
    id: 'outdated-software',
    name: 'Outdated & Vulnerable Software',
    domain: 'Configuration & Stack',
    severityLabel: 'Medium–High Risk',
    plainDefinition:
      'Running operating systems, web frameworks, container base images, or third-party dependencies that contain publicly documented vulnerabilities (CVEs).',
    practicalScenario:
      'An organization builds a reliable web portal but leaves an open-source file-parsing library unpatched for 18 months after a critical remote-execution flaw is published.',
    vulnerablePattern:
      '// Unmonitored dependency tree with end-of-life runtime and unpatched transitive packages',
    securePattern:
      '// Automated SBOM tracking, lockfiles, Dependabot/SCA alerts, and scheduled patch SLA windows',
    remediationSteps: [
      'Maintain a complete Software Bill of Materials (SBOM) covering OS packages, containers, and libraries.',
      'Integrate Software Composition Analysis (SCA) into CI/CD pipelines to flag known CVEs early.',
      'Establish clear patching Service Level Agreements (SLAs) based on vulnerability severity.',
    ],
  },
];

export const LAB_SCENARIOS: LabScenario[] = [
  {
    id: 'juice-shop-lab',
    title: 'Authorized Web App Inspection in OWASP Juice Shop',
    environment: 'Local Docker Container (127.0.0.1:3000) · Burp Suite Community',
    focusArea: 'Broken Access Control & Input Validation',
    walkthrough: [
      'Launch the official OWASP Juice Shop container locally on an isolated workstation with no external exposure.',
      'Route browser traffic through Burp Suite Proxy scoped strictly to localhost:3000.',
      'Create two test student accounts, inspect API basket identifiers in Burp Repeater, and observe how missing server-side ownership checks expose another test user’s cart.',
      'Document the root cause and verify how binding the query to the authenticated session ID eliminates the flaw.',
    ],
    keyTakeaway:
      'Never trust client-supplied identifiers; enforce authorization on the server for every single object lookup.',
  },
  {
    id: 'virtual-network-lab',
    title: 'Isolated Network Segmentation & Service Audit Lab',
    environment: 'Host-Only VirtualBox Subnet (192.168.56.0/24) · Kali Linux + Metasploitable',
    focusArea: 'Surface Mapping & Patch Verification',
    walkthrough: [
      'Configure a host-only virtual network adapter so lab virtual machines cannot communicate with the public internet or corporate LAN.',
      'Run a targeted Nmap service scan from the Kali VM to enumerate listening ports and software versions on the lab target.',
      'Cross-reference discovered legacy banners with Nessus Essentials scan output to separate true exposures from informational noise.',
      'Practice disabling unnecessary services and applying firewall rules on the target host, then re-scan to confirm a reduced attack surface.',
    ],
    keyTakeaway:
      'Decommissioning unused services and enforcing strict host firewalls reduces risk before complex exploits ever become relevant.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'fintech-api-case',
    sector: 'Digital Banking Staging Environment',
    title: 'Closing Multi-Tenant API Authorization Gaps Before Launch',
    challenge:
      'Prior to onboarding new business customers, an engineering team wanted assurance that its new microservice API properly isolated tenant records.',
    assessmentApproach:
      'Authorized gray-box testing combined Burp Suite API replay with automated role-matrix checks across 42 endpoints using dedicated test accounts.',
    outcome:
      'Testers identified two export endpoints missing tenant-ID verification. Developers added centralized middleware enforcement, and retesting confirmed full tenant isolation prior to public release.',
  },
  {
    id: 'healthcare-cloud-case',
    sector: 'Healthcare Scheduling Portal',
    title: 'Hardening Cloud Misconfigurations and Legacy Dependencies',
    challenge:
      'A growing clinic network needed to unify patch management across staging servers and verify patient portal compliance readiness.',
    assessmentApproach:
      'Credentialed Nessus baseline scans were paired with manual cloud storage audits and TLS configuration validation.',
    outcome:
      'The team retired three legacy TLS 1.1 endpoints, restricted an overly permissive staging bucket, and established monthly automated dependency scanning.',
  },
];

export const ETHICS_PILLARS = [
  {
    title: 'Explicit Written Authorization',
    detail:
      'Security testing without written permission from the legal asset owner is unauthorized access under cybercrime laws (such as the Computer Fraud and Abuse Act or Computer Misuse Act). Always verify signed scope documents before running a single scan.',
  },
  {
    title: 'Minimized Operational Impact',
    detail:
      'Ethical testers protect system availability. Avoid denial-of-service payloads, destructive database commands, or indiscriminate brute-force attacks that could degrade legitimate user services.',
  },
  {
    title: 'Coordinated Responsible Disclosure',
    detail:
      'When researchers discover flaws through approved Bug Bounty or Vulnerability Disclosure Programs (VDPs), findings must be reported privately to the vendor with clear reproduction steps and reasonable remediation timelines—never published or sold prematurely.',
  },
  {
    title: 'Confidentiality & Data Stewardship',
    detail:
      'If a controlled test reveals sensitive personal or financial records, stop further extraction immediately, capture only minimal proof-of-concept metadata, encrypt all report artifacts, and purge test data after closure.',
  },
];

export const COMPLIANCE_FRAMEWORKS: ComplianceFramework[] = [
  {
    id: 'iso-27001',
    name: 'ISO/IEC 27001',
    fullName: 'Information Security Management System (ISMS)',
    jurisdiction: 'International Standard',
    vaptMandate:
      'Annex A controls (including Technical Vulnerability Management, Control A.8.8) require organizations to identify technical vulnerabilities promptly, evaluate exposure, and apply appropriate risk treatment.',
    practicalAlignment: [
      'Regular vulnerability scanning provides continuous evidence for ISMS internal audits.',
      'Annual penetration testing validates that technical controls work as documented.',
      'Retesting reports prove corrective actions were verified effectively.',
    ],
  },
  {
    id: 'pci-dss',
    name: 'PCI DSS v4.0',
    fullName: 'Payment Card Industry Data Security Standard',
    jurisdiction: 'Global Payment Ecosystem',
    vaptMandate:
      'Requirement 11 mandates quarterly internal and external vulnerability scans (via Approved Scanning Vendors for external IPs) plus annual internal and external penetration testing—and retesting after significant infrastructure changes.',
    practicalAlignment: [
      'Verifies strict network segmentation isolating the Cardholder Data Environment (CDE).',
      'Combines automated CVE detection with manual application-layer exploitation checks.',
      'Requires documented remediation and re-test sign-off for high-risk findings.',
    ],
  },
  {
    id: 'gdpr',
    name: 'GDPR',
    fullName: 'General Data Protection Regulation',
    jurisdiction: 'European Union / EEA',
    vaptMandate:
      'Article 32 requires controllers and processors to implement technical and organizational measures ensuring ongoing security, including "a process for regularly testing, assessing and evaluating the effectiveness" of safeguards.',
    practicalAlignment: [
      'Demonstrates due diligence in protecting personal data against unauthorized access.',
      'Identifies weak authentication or unencrypted storage before a reportable breach occurs.',
      'Supports Data Protection Impact Assessments (DPIAs) with empirical technical evidence.',
    ],
  },
  {
    id: 'nist',
    name: 'NIST SP 800-115 & CSF',
    fullName: 'National Institute of Standards and Technology',
    jurisdiction: 'U.S. Federal & Global Industry Reference',
    vaptMandate:
      'NIST SP 800-115 establishes the Technical Guide to Information Security Testing and Assessment, while NIST CSF 2.0 integrates continuous vulnerability identification and response within the Identify and Protect functions.',
    practicalAlignment: [
      'Provides standardized four-phase testing discipline: Planning, Discovery, Attack, and Reporting.',
      'Encourages risk-based prioritization rather than treating all vulnerabilities equally.',
      'Bridges technical assessment findings directly into executive governance metrics.',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-difference',
    question: 'Do we need both Vulnerability Assessment and Penetration Testing?',
    answer:
      'Yes. A vulnerability assessment acts like a wide-angle health check that continuously catalogs known weaknesses across your systems, while penetration testing simulates a skilled adversary to test whether those weaknesses can be chained into a real breach. Using both ensures broad coverage and deep validation.',
  },
  {
    id: 'faq-frequency',
    question: 'How often should an organization perform VAPT?',
    answer:
      'Automated vulnerability assessments are best run continuously, weekly, or monthly. Comprehensive manual penetration tests are typically conducted annually, after major application releases, following cloud architecture migrations, or when required by standards such as PCI DSS.',
  },
  {
    id: 'faq-disruption',
    question: 'Can penetration testing break or take down live systems?',
    answer:
      'Well-governed penetration tests are designed to minimize operational risk. Testers agree on strict Rules of Engagement beforehand, test against staging environments whenever possible, avoid destructive denial-of-service checks, and maintain direct emergency communication with operations teams.',
  },
  {
    id: 'faq-beginners',
    question: 'How can cybersecurity students practice VAPT legally?',
    answer:
      'Students should build isolated local labs using VirtualBox/Docker with deliberately vulnerable targets (such as OWASP Juice Shop, DVWA, or Metasploitable) or train on authorized online platforms like TryHackMe, Hack The Box, and PortSwigger Web Security Academy. Never test third-party websites without explicit written authorization.',
  },
  {
    id: 'faq-tools-enough',
    question: 'Is running an automated scanner like Nessus or Nmap enough for a full VAPT?',
    answer:
      'No. Automated scanners excel at detecting known CVEs, open ports, and common misconfigurations, but they cannot understand complex business logic—such as an authorization bypass in a custom checkout workflow or multi-step privilege escalation. Human analytical testing remains essential.',
  },
];
