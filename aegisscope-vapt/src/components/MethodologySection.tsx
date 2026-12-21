import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, FileCheck2 } from 'lucide-react';
import { METHODOLOGY_STAGES } from '../data/vaptContent';
import methodologyDiagramImg from '../assets/images/diagram_vapt_methodology_1797079982979.jpg';

export default function MethodologySection() {
  const [activeStep, setActiveStep] = useState(1);
  const [imgError, setImgError] = useState(false);

  const currentStage =
    METHODOLOGY_STAGES.find((stage) => stage.step === activeStep) ?? METHODOLOGY_STAGES[0];

  return (
    <section id="methodology" className="border-b border-slate-800/80 bg-[#060B18] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium tracking-wider text-cyan-400">
              Assessment Lifecycle · 7 Structured Phases
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              End-to-End VAPT Methodology
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              A reliable security assessment follows a disciplined, repeatable sequence. Beginning with
              formal authorization and concluding only after fixes are verified, these seven stages
              protect system stability while delivering measurable risk reduction.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[210px] overflow-hidden rounded-xl border border-slate-800/90 bg-[#0A1224]">
              {!imgError ? (
                <img
                  src={methodologyDiagramImg}
                  alt="Technical blueprint diagram illustrating a sequential seven-stage security assessment pipeline"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[210px] items-center justify-center p-6 text-center">
                  <p className="font-display text-base font-medium text-slate-300">
                    Seven-Stage VAPT Pipeline: Authorization → Discovery → Testing → Verification
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060B18]/60 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>

        {/* Interactive 7-Stage Stepper & Detail Panel */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div
              role="tablist"
              aria-label="VAPT Methodology Phases"
              className="divide-y divide-slate-800/80 overflow-hidden rounded-xl border border-slate-800/80 bg-[#0A1224]"
            >
              {METHODOLOGY_STAGES.map((stage) => {
                const isSelected = stage.step === activeStep;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`methodology-panel-${stage.step}`}
                    onClick={() => setActiveStep(stage.step)}
                    className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400 ${
                      isSelected
                        ? 'bg-cyan-500/10 text-white'
                        : 'text-slate-300 hover:bg-slate-900/60 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums ${
                          isSelected ? 'text-cyan-400' : 'text-slate-500'
                        }`}
                      >
                        0{stage.step}
                      </span>
                      <span className="truncate text-sm font-semibold">
                        {stage.title.replace(/^0\d\.\s*/, '')}
                      </span>
                    </div>
                    <span
                      className={`text-xs whitespace-nowrap shrink-0 ${
                        isSelected ? 'text-cyan-300 font-medium' : 'text-slate-500'
                      }`}
                    >
                      {isSelected ? 'Active' : 'View'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              id={`methodology-panel-${currentStage.step}`}
              role="tabpanel"
              className="flex h-full flex-col justify-between rounded-xl border border-slate-800/80 bg-[#0A1224] p-6 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                  <span className="font-mono font-medium tabular-nums text-cyan-400">
                    Stage {currentStage.step} of {METHODOLOGY_STAGES.length}
                  </span>
                  <span>{currentStage.shortTitle}</span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold text-white">
                  {currentStage.title}
                </h3>

                <p className="mt-2 text-sm font-medium text-cyan-200/90">
                  {currentStage.objective}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {currentStage.explanation}
                </p>

                <div className="mt-6">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Core Activities
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-200">
                    {currentStage.keyActivities.map((activity) => (
                      <li key={activity} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400"
                          aria-hidden="true"
                        />
                        <span>{activity}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-start gap-3 rounded-lg border border-slate-800 bg-[#060B18] p-4">
                  <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-slate-400">Primary Stage Deliverable</p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      {currentStage.deliverable}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between gap-4 border-t border-slate-800/80 pt-5">
                <button
                  type="button"
                  onClick={() => setActiveStep((prev) => Math.max(1, prev - 1))}
                  disabled={activeStep === 1}
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-200 whitespace-nowrap transition-colors hover:border-cyan-400/60 hover:text-cyan-300 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Previous Stage
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setActiveStep((prev) => Math.min(METHODOLOGY_STAGES.length, prev + 1))
                  }
                  disabled={activeStep === METHODOLOGY_STAGES.length}
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950 whitespace-nowrap transition-colors hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next Stage
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
