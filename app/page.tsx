export default function IntakeConversionGroupPage() {
  const proofItems = [
    "Built for personal injury firms",
    "Focused on signed-case ROI, not vanity metrics",
    "Designed to uncover intake leaks before they cost more cases",
  ];

  const benefits = [
    "Reduce wasted ad spend",
    "Identify low-quality lead sources",
    "Improve intake response time",
    "Qualify leads faster",
    "Route better cases more effectively",
    "Understand which channels actually produce signed cases",
    "Improve ROI from existing lead flow",
  ];

  const issues = [
    "Low-intent leads",
    "Weak screening questions",
    "Slow response times",
    "No lead scoring model",
    "Poor attribution",
    "Bad channels still spending",
  ];

  const deliverables = [
    "PI Marketing Scorecard",
    "Intake Qualification Checklist",
    "Lead Scoring Framework",
    "5-Minute Response SOP",
    "KPI Tracking Outline",
    "Priority Fix Report",
  ];

  const inclusions = [
    ["Lead Quality Review", "Identify whether your marketing is bringing in viable cases or just activity."],
    ["Intake Conversion Review", "Evaluate response speed, missed calls, screening, and follow-up."],
    ["Lead Scoring Framework", "Define which inquiries deserve immediate priority based on strength and fit."],
    ["5-Minute Response SOP", "Tighten the follow-up workflow for high-priority leads."],
    ["KPI Tracking Framework", "Focus on cost per qualified lead, cost per signed case, and speed to contact."],
    ["Priority Fix Plan", "Get a practical breakdown of what to improve first."],
  ];

  return (
    <div className="min-h-screen bg-[#f8f6f1] text-slate-900">
      <section className="border-b border-[#d8c9a5] bg-[radial-gradient(circle_at_top,_#17304f_0%,_#0f1f33_55%,_#0b1624_100%)] text-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="mb-4 inline-flex rounded-full border border-[#d8c9a5]/60 bg-white/10 px-4 py-1.5 text-sm font-medium text-[#f0e3bf] backdrop-blur">
                Intake Conversion Group
              </div>
              <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Improve Intake Conversions. Sign Better Cases.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">
                A focused audit built to help personal injury firms improve lead quality, intake response speed, and signed-case ROI.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button className="rounded-2xl bg-[#d4af62] px-6 py-3 text-sm font-semibold text-[#0f1f33] shadow-lg shadow-black/20 transition hover:brightness-105">
                  Get My PI Intake Conversion Audit
                </button>
                <button className="rounded-2xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15">
                  See What’s Included
                </button>
              </div>
              <div className="mt-8 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  "Reduce wasted ad spend",
                  "Improve intake response speed",
                  "Track signed-case ROI",
                ].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/15 bg-white/10 p-4 text-sm text-slate-100 backdrop-blur">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-[#d8c9a5]/70 bg-white p-6 text-slate-900 shadow-2xl shadow-black/25">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="text-xl font-semibold text-[#10223b]">Request the Audit</h2>
                <span className="rounded-full bg-[#f7efd8] px-3 py-1 text-xs font-semibold text-[#8a6a2b]">PI Intake Conversion Audit</span>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Name</label>
                  <input className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none placeholder:text-slate-400 focus:border-[#b69453]" placeholder="Your full name" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Law Firm</label>
                  <input className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none placeholder:text-slate-400 focus:border-[#b69453]" placeholder="Firm name" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-sm font-medium text-slate-700">Email</label>
                    <input className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none placeholder:text-slate-400 focus:border-[#b69453]" placeholder="you@firm.com" />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-slate-700">Phone</label>
                    <input className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none placeholder:text-slate-400 focus:border-[#b69453]" placeholder="(555) 555-5555" />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Biggest intake or lead conversion challenge right now</label>
                  <textarea className="min-h-[110px] w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none placeholder:text-slate-400 focus:border-[#b69453]" placeholder="Low-quality leads, slow response, unclear ROI, weak conversion from inquiry to signed case..." />
                </div>
                <button className="w-full rounded-2xl bg-[#10223b] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-300 transition hover:opacity-95">
                  Get My PI Intake Conversion Audit
                </button>
                <p className="text-xs leading-5 text-slate-500">
                  Best fit for solo and small-to-mid-sized personal injury firms already generating inquiries but not converting enough of them into signed cases.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#e8dcc0] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-6 lg:px-8">
          <div className="grid gap-4 md:grid-cols-3">
            {proofItems.map((item) => (
              <div key={item} className="rounded-2xl border border-[#eee3ca] bg-[#fffdf8] px-5 py-4 text-sm font-medium text-[#17304f] shadow-sm">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8a6a2b]">The problem</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#10223b] sm:text-4xl">
              More leads do not automatically create more retained clients
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">
              Many personal injury firms already generate enough inquiries. What they do not have is a system for separating qualified opportunities from junk leads, responding fast enough, and tracking which channels actually produce signed cases.
            </p>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700">
              If your reporting stops at clicks, phone calls, or form fills, you may be optimizing for the wrong thing.
            </p>
          </div>
          <div className="rounded-[2rem] border border-[#e6d8b7] bg-[#fffaf0] p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8a6a2b]">Core message</p>
            <p className="mt-4 text-2xl font-bold leading-tight text-[#10223b]">
              You do not need more leads. You need fewer wasted leads and better intake conversions.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f2ede2]">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8a6a2b]">The solution</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#10223b] sm:text-4xl">
            Introducing the PI Intake Conversion Audit
          </h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">
            A focused audit of the systems that determine whether inbound leads become retained clients — and where qualified cases are leaking out before they sign.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {inclusions.map(([title, desc]) => (
              <div key={title} className="rounded-[2rem] border border-[#e5d8b9] bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-[#10223b]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8a6a2b]">What this helps your firm do</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#10223b] sm:text-4xl">
              Fix the leaks before you buy more traffic
            </h2>
            <ul className="mt-6 space-y-4 text-base leading-7 text-slate-700">
              {benefits.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-[#b69453]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[2rem] border border-[#e5d8b9] bg-white p-8 shadow-xl shadow-[#cbb98d]/10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8a6a2b]">Common issues uncovered</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {issues.map((item) => (
                <div key={item} className="rounded-2xl bg-[#fffaf0] p-4 text-sm font-medium text-[#17304f]">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#10223b] text-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#d8c9a5]">Booking flow</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Simple next step. Clear review. No wasted back-and-forth.
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
                The prototype is set up for a direct-response path: request the audit, capture the firm details, review the intake problem, and move qualified prospects into a consultation or follow-up sequence.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  "1. Submit request",
                  "2. Review intake issues",
                  "3. Book audit discussion",
                ].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-100">
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
              <h3 className="text-xl font-semibold">Recommended CTA flow</h3>
              <div className="mt-5 space-y-4 text-sm leading-6 text-slate-200">
                <div className="rounded-2xl bg-white/5 p-4">Primary CTA: <span className="font-semibold text-white">Get My PI Intake Conversion Audit</span></div>
                <div className="rounded-2xl bg-white/5 p-4">Secondary CTA: <span className="font-semibold text-white">Book My PI Intake Conversion Audit</span></div>
                <div className="rounded-2xl bg-white/5 p-4">Best handoff: form submission first, then calendar or direct follow-up.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0c1727] text-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#d8c9a5]">What you receive</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                A practical package your team can act on right away
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
                This is not vague marketing advice. The audit is built to produce a usable scorecard, operational recommendations, and a clear path to better lead quality and signed-case performance.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {deliverables.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm font-medium text-slate-100 shadow-sm">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="rounded-[2rem] border border-[#e5d8b9] bg-white p-8 shadow-xl shadow-[#cbb98d]/10 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8a6a2b]">Ready to see what your intake process is really costing you?</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#10223b] sm:text-4xl">
                Find out where qualified cases are leaking out of your intake process before you spend another dollar on lead generation
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-700">
                If your firm is already generating inquiries but not seeing enough signed cases, the next step is not more guesswork. It is a better intake conversion system.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <button className="rounded-2xl bg-[#10223b] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-300 transition hover:opacity-95">
                Book My PI Intake Conversion Audit
              </button>
              <button className="rounded-2xl border border-[#d5c19b] bg-[#fffaf0] px-6 py-3 text-sm font-semibold text-[#17304f] shadow-sm transition hover:bg-[#f9f2e2]">
                Request More Details
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}