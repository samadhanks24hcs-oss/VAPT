import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, Send } from 'lucide-react';

interface ContactFormValues {
  fullName: string;
  email: string;
  organization: string;
  inquiryType: 'VAPT Assessment Inquiry' | 'Educational / Lab Question' | 'Compliance Guidance';
  message: string;
  authorizationConfirmed: boolean;
}

type FormErrors = Partial<Record<keyof ContactFormValues, string>>;

const INITIAL_VALUES: ContactFormValues = {
  fullName: '',
  email: '',
  organization: '',
  inquiryType: 'VAPT Assessment Inquiry',
  message: '',
  authorizationConfirmed: false,
};

export default function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<ContactFormValues | null>(null);

  const validate = (formValues: ContactFormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (formValues.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formValues.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formValues.organization.trim().length < 2) {
      nextErrors.organization = 'Please specify your organization, university, or role.';
    }
    if (formValues.message.trim().length < 20) {
      nextErrors.message =
        'Please describe your scope or question in at least 20 characters.';
    }
    if (!formValues.authorizationConfirmed) {
      nextErrors.authorizationConfirmed =
        'Please confirm that any assessment inquiry involves systems you own or are authorized to test.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmittedData(values);
      setValues(INITIAL_VALUES);
    }
  };

  const updateField = <K extends keyof ContactFormValues>(key: K, value: ContactFormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
    }
  };

  return (
    <section id="contact" className="border-b border-slate-800/80 bg-[#060B18] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wider text-cyan-400">
              Contact · Assessment &amp; Learning Inquiries
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Request Security Guidance or Scope Review
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Have a question about VAPT methodologies, safe student lab setups, or scoping an
              authorized security assessment for your organization? Complete the form to prepare
              a structured inquiry.
            </p>

            <div className="mt-8 space-y-5 border-t border-slate-800/80 pt-6 text-sm text-slate-300">
              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  Before Requesting a Penetration Test
                </h3>
                <ul className="mt-2.5 space-y-2 text-slate-400">
                  <li>Define exact target domains, IP ranges, or staging URLs.</li>
                  <li>Identify whether testing is black-box, gray-box, or white-box.</li>
                  <li>Confirm written authorization from the legal asset owner.</li>
                </ul>
              </div>

              <div className="flex items-center gap-2.5 text-xs text-slate-400">
                <Mail className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span>Inquiries are validated locally in your browser—no external tracking.</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-800/80 bg-[#0A1224] p-6 sm:p-8">
              {submittedData ? (
                <div className="space-y-5 py-4" role="status" aria-live="polite">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-cyan-400" />
                    <div>
                      <h3 className="font-display text-xl font-semibold text-white">
                        Inquiry Validated and Prepared
                      </h3>
                      <p className="mt-1 text-sm text-slate-300">
                        Thank you, {submittedData.fullName}. Your{' '}
                        <strong className="text-white">{submittedData.inquiryType}</strong> details
                        passed all validation checks.
                      </p>
                    </div>
                  </div>

                  <dl className="grid gap-3 rounded-lg border border-slate-800 bg-[#060B18] p-4 text-xs sm:grid-cols-2">
                    <div>
                      <dt className="text-slate-400">Contact Email</dt>
                      <dd className="mt-0.5 font-medium text-slate-100">{submittedData.email}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-400">Organization / Role</dt>
                      <dd className="mt-0.5 font-medium text-slate-100">
                        {submittedData.organization}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-slate-400">Summary</dt>
                      <dd className="mt-0.5 leading-relaxed text-slate-200">
                        {submittedData.message}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={() => setSubmittedData(null)}
                    className="inline-flex min-h-11 items-center rounded-lg border border-cyan-500/60 px-4 py-2 text-xs font-semibold text-cyan-300 transition-colors hover:bg-cyan-500/10"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-slate-200"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={values.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'contact-name-error' : undefined}
                        placeholder="Alex Morgan"
                        className="mt-1.5 h-11 w-full rounded-lg border border-slate-700/90 bg-[#060B18] px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25"
                      />
                      {errors.fullName && (
                        <p id="contact-name-error" className="mt-1.5 text-xs text-amber-300">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-slate-200"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={values.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="alex@organization.org"
                        className="mt-1.5 h-11 w-full rounded-lg border border-slate-700/90 bg-[#060B18] px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25"
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-1.5 text-xs text-amber-300">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-org"
                        className="block text-xs font-semibold text-slate-200"
                      >
                        Organization or Role
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        value={values.organization}
                        onChange={(e) => updateField('organization', e.target.value)}
                        aria-invalid={Boolean(errors.organization)}
                        aria-describedby={errors.organization ? 'contact-org-error' : undefined}
                        placeholder="Security Analyst / Acme Systems"
                        className="mt-1.5 h-11 w-full rounded-lg border border-slate-700/90 bg-[#060B18] px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25"
                      />
                      {errors.organization && (
                        <p id="contact-org-error" className="mt-1.5 text-xs text-amber-300">
                          {errors.organization}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-type"
                        className="block text-xs font-semibold text-slate-200"
                      >
                        Inquiry Type
                      </label>
                      <select
                        id="contact-type"
                        value={values.inquiryType}
                        onChange={(e) =>
                          updateField(
                            'inquiryType',
                            e.target.value as ContactFormValues['inquiryType']
                          )
                        }
                        className="mt-1.5 h-11 w-full rounded-lg border border-slate-700/90 bg-[#060B18] px-3.5 text-sm text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25"
                      >
                        <option value="VAPT Assessment Inquiry">VAPT Assessment Inquiry</option>
                        <option value="Educational / Lab Question">
                          Educational / Lab Question
                        </option>
                        <option value="Compliance Guidance">Compliance Guidance</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-slate-200"
                    >
                      Question or Assessment Scope
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Describe the application/network scope, compliance goal (e.g. ISO 27001 or PCI DSS), or your cybersecurity learning question..."
                      className="mt-1.5 w-full rounded-lg border border-slate-700/90 bg-[#060B18] p-3.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25"
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1.5 text-xs text-amber-300">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="flex items-start gap-3 text-xs leading-relaxed text-slate-300">
                      <input
                        type="checkbox"
                        checked={values.authorizationConfirmed}
                        onChange={(e) => updateField('authorizationConfirmed', e.target.checked)}
                        aria-invalid={Boolean(errors.authorizationConfirmed)}
                        aria-describedby={
                          errors.authorizationConfirmed ? 'contact-auth-error' : undefined
                        }
                        className="mt-0.5 h-4 w-4 rounded border-slate-600 bg-[#060B18] text-cyan-500 focus:ring-cyan-400"
                      />
                      <span>
                        I confirm that any systems discussed in this inquiry are owned by me or my
                        organization, or are covered by explicit written authorization for security
                        testing.
                      </span>
                    </label>
                    {errors.authorizationConfirmed && (
                      <p id="contact-auth-error" className="mt-1.5 text-xs text-amber-300">
                        {errors.authorizationConfirmed}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 whitespace-nowrap transition-colors duration-150 hover:bg-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Submit Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
