export default function RegulatoryIntelligencePortfolio() {
  const prudentialMetrics = [
    { label: 'Capital Adequacy', value: '16.4%', status: 'Stable' },
    { label: 'Liquidity Coverage', value: '132%', status: 'Monitoring' },
    { label: 'NPL Exposure', value: '5.2%', status: 'Elevated' },
    { label: 'Macro Risk Index', value: 'Moderate', status: 'Active Review' },
  ];

  const escalationFlow = [
    'Risk Signal Detected',
    'Prudential Review',
    'Supervisory Assessment',
    'Escalation Committee',
    'Corrective Directive',
    'Follow-Up Monitoring',
  ];

  const governanceItems = [
    {
      title: 'Governance Reporting Framework',
      description:
        'Designed standardized governance oversight structures for public bodies to strengthen accountability and compliance reporting.',
    },
    {
      title: 'Institutional Risk Registers',
      description:
        'Mapped governance vulnerabilities, internal control weaknesses, and institutional remediation pathways.',
    },
    {
      title: 'Oversight Architecture',
      description:
        'Developed structured governance intelligence flows supporting institutional accountability and risk visibility.',
    },
  ];

  const experienceBlocks = [
    {
      institution: 'Bank of Jamaica',
      title: 'Prudential Monitoring & Financial Surveillance',
      points: [
        'Early warning indicator monitoring',
        'Capital adequacy and liquidity analysis',
        'Loan portfolio and NPL assessment',
        'Regulatory return analytics',
        'Macroprudential risk surveillance',
      ],
    },
    {
      institution: 'Financial Services Commission — Jamaica',
      title: 'Securities Supervision & Macro-Financial Analysis',
      points: [
        'Bloomberg-based market intelligence monitoring',
        'Supervisory risk dashboards',
        'Committee reporting and sector analysis',
        'Volatility and exposure assessments',
        'Macro-financial supervisory reporting',
      ],
    },
    {
      institution: 'Financial Services Commission — Turks & Caicos',
      title: 'Supervisory Examinations & Escalation',
      points: [
        'On-site and off-site supervision',
        'Regulatory breach analysis',
        'Escalation and corrective action workflows',
        'Prudential examination reporting',
        'AML/CFT supervisory assessment tools',
      ],
    },
    {
      institution: 'Integrity Commission of Jamaica',
      title: 'Governance Oversight & Institutional Accountability',
      points: [
        'Governance risk assessments',
        'Internal control evaluation',
        'Institutional accountability frameworks',
        'Public-sector compliance oversight',
        'Corporate governance reporting architecture',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#eef3f8] text-slate-900 overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.18),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(239,68,68,0.12),transparent_25%)]" />
      </div>

      <header className="sticky top-0 z-50 backdrop-blur-xl border-b border-slate-200/80 bg-[#eef3f8]/80">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <p className="text-xs tracking-[0.35em] text-slate-700 uppercase">
              Supervisory Intelligence Interface
            </p>
            <h1 className="text-lg font-semibold mt-1">
              Shanae R. McKoy
            </h1>
          </div>

          <nav className="hidden md:flex gap-8 text-sm text-slate-700">
            <a href="#monitoring" className="hover:text-slate-900 transition">
              Monitoring
            </a>
            <a href="#supervision" className="hover:text-slate-900 transition">
              Supervision
            </a>
            <a href="#governance" className="hover:text-slate-900 transition">
              Governance
            </a>
            <a href="#intelligence" className="hover:text-slate-900 transition">
              Intelligence Lab
            </a>
          </nav>
        </div>
      </header>

      <section className="relative max-w-7xl mx-auto px-6 pt-24 pb-20 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-slate-700 bg-slate-100 text-xs tracking-widest uppercase text-slate-700 mb-8">
            Regulatory Intelligence & Prudential Oversight
          </div>

          <h2 className="text-5xl md:text-7xl font-semibold leading-[1.05] tracking-tight">
            Prudential Risk.
            <br />
            Supervisory Intelligence.
            <br />
            Governance Oversight.
          </h2>

          <p className="mt-8 text-lg text-slate-700 leading-8 max-w-2xl">
            Regulatory specialist with experience spanning prudential supervision,
            macro-financial monitoring, governance risk analysis, supervisory
            escalation processes, and institutional oversight across banking,
            securities, and public-sector environments.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            {['Risk Monitoring', 'Macroprudential Analysis', 'Supervisory Reporting', 'Governance Oversight'].map((item) => (
              <div
                key={item}
                className="px-5 py-3 rounded-xl border border-slate-200 bg-slate-100 text-sm text-slate-300"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="rounded-3xl border border-slate-200 bg-[#08101d] p-6 shadow-[0_25px_80px_rgba(15,23,42,0.08)] overflow-hidden relative">
            <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.22),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(239,68,68,0.18),transparent_25%)]" />

            <div className="relative z-10 flex items-center justify-between border-b border-slate-200 pb-4 mb-6">
              <div>
                <p className="text-xs tracking-[0.3em] uppercase text-slate-600">
                  Supervisory Monitoring Environment
                </p>
                <h3 className="mt-2 text-xl font-semibold text-slate-900">
                  Prudential Intelligence Dashboard
                </h3>
              </div>

              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/70 animate-pulse" />
                <div className="w-3 h-3 rounded-full bg-amber-400/70 animate-pulse" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/70 animate-pulse" />
              </div>
            </div>

            <div className="relative z-10 grid grid-cols-2 gap-4 mb-6">
              {prudentialMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-950/90 to-slate-900/70 p-5 backdrop-blur-xl"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-slate-600">
                        {metric.label}
                      </p>

                      <h4 className="text-3xl font-semibold mt-3 text-slate-900">
                        {metric.value}
                      </h4>
                    </div>

                    <div className="w-10 h-10 rounded-xl border border-slate-700 bg-slate-100/70 flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-amber-400" />
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-xs uppercase tracking-[0.25em] text-slate-600">
                      Supervisory Status
                    </span>

                    <span className="text-xs uppercase tracking-[0.25em] text-amber-300">
                      {metric.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="relative z-10 rounded-3xl border border-slate-700 bg-gradient-to-br from-[#0d1726] via-[#111827] to-[#0a1220] p-6 mb-6 overflow-hidden">
              <div className="absolute inset-0 opacity-30 bg-[linear-gradient(to_right,rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.08)_1px,transparent_1px)] bg-[size:32px_32px]" />

              <div className="relative z-10 flex justify-between items-center mb-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-slate-700">
                    Macroprudential Market Surveillance
                  </p>
                  <h4 className="text-xl font-medium mt-2 text-slate-900">
                    Bond Yield & Liquidity Stress Monitoring
                  </h4>
                </div>

                <div className="text-right">
                  <p className="text-xs text-slate-700 uppercase tracking-widest">
                    Volatility State
                  </p>
                  <p className="text-lg font-semibold text-amber-300 mt-2">
                    Elevated Risk
                  </p>
                </div>
              </div>

              <div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-6">
                <div className="relative h-64 rounded-3xl border border-slate-700 bg-gradient-to-br from-[#111c2d] to-[#09111d] overflow-hidden p-6 shadow-inner shadow-blue-500/5">
                  <svg viewBox="0 0 500 220" className="absolute inset-0 w-full h-full">
                    <defs>
                      <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#2563eb" stopOpacity="0.1" />
                      </linearGradient>
                    </defs>

                    <polyline
                      fill="none"
                      stroke="#60a5fa"
                      strokeWidth="4"
                      points="0,180 60,160 120,170 180,120 240,130 300,90 360,110 420,60 500,40"
                    />

                    <polyline
                      fill="none"
                      stroke="#fbbf24"
                      strokeWidth="3"
                      points="0,150 60,145 120,135 180,128 240,115 300,120 360,100 420,110 500,85"
                    />

                    <circle cx="420" cy="60" r="7" fill="#f87171" />
                    <circle cx="500" cy="40" r="7" fill="#f87171" />
                  </svg>

                  <div className="absolute bottom-5 left-6 right-6 flex justify-between text-[10px] uppercase tracking-widest text-slate-600">
                    <span>Q1</span>
                    <span>Q2</span>
                    <span>Q3</span>
                    <span>Q4</span>
                    <span>Stress Period</span>
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    ['Liquidity Stress', 72, 'bg-amber-400'],
                    ['Capital Pressure', 58, 'bg-blue-400'],
                    ['Market Exposure', 84, 'bg-red-400'],
                    ['NPL Risk', 63, 'bg-violet-400'],
                  ].map(([label, value, color]) => (
                    <div
                      key={label}
                      className="rounded-2xl border border-slate-700 bg-gradient-to-r from-slate-900/90 to-slate-800/60 p-5"
                    >
                      <div className="flex justify-between mb-3">
                        <p className="text-sm text-slate-300 font-medium">
                          {label}
                        </p>

                        <p className="text-sm text-slate-900 font-semibold">
                          {value}%
                        </p>
                      </div>

                      <div className="h-3 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${color}`}
                          style={{ width: `${value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative z-10 rounded-3xl border border-slate-200 bg-white/90 p-6">
              <div className="flex justify-between mb-6">
                <div>
                  <p className="text-xs tracking-[0.25em] uppercase text-slate-600">
                    Supervisory Escalation Framework
                  </p>
                  <h4 className="mt-2 text-xl font-medium text-slate-900">
                    Corrective Action & Risk Escalation Workflow
                  </h4>
                </div>

                <div className="text-right">
                  <p className="text-xs uppercase tracking-widest text-slate-600">
                    Current State
                  </p>
                  <p className="text-sm text-red-300 mt-2">
                    Escalation Triggered
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {escalationFlow.map((step, index) => (
                  <div
                    key={step}
                    className="relative rounded-2xl border border-slate-200 bg-white p-5 min-h-[110px] flex flex-col justify-between"
                  >
                    <div className="absolute top-4 right-4 w-3 h-3 rounded-full bg-red-400/70" />

                    <span className="text-[10px] uppercase tracking-[0.3em] text-slate-600">
                      Step {index + 1}
                    </span>

                    <h5 className="text-sm leading-6 font-medium text-slate-200 mt-5">
                      {step}
                    </h5>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="monitoring" className="max-w-7xl mx-auto px-6 py-24">
        <div className="mb-16">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-600">
            Regulatory Systems Experience
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold mt-5 max-w-4xl leading-tight">
            Supervisory work structured around institutional monitoring,
            intelligence generation, risk escalation, and governance oversight.
          </h2>
        </div>

        <div className="space-y-10">
          {experienceBlocks.map((block) => (
            <div
              key={block.institution}
              className="grid lg:grid-cols-[1.1fr_1fr] gap-10 rounded-3xl border border-slate-200 bg-[#0c111c] p-8"
            >
              <div>
                <p className="text-sm tracking-[0.25em] uppercase text-slate-600">
                  {block.institution}
                </p>

                <h3 className="mt-4 text-3xl font-semibold leading-tight">
                  {block.title}
                </h3>

                <div className="mt-8 grid gap-4">
                  {block.points.map((point) => (
                    <div
                      key={point}
                      className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white/70 p-4"
                    >
                      <div className="mt-1 w-2 h-2 rounded-full bg-blue-400" />
                      <p className="text-slate-300 leading-7">{point}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-100 p-6 relative overflow-hidden">
                <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.18),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(239,68,68,0.12),transparent_30%)]" />

                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-8">
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-600">
                          Supervisory Analytics Environment
                        </p>
                        <h4 className="mt-2 text-xl font-medium">
                          Institutional Risk Intelligence
                        </h4>
                      </div>

                      <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/70" />
                        <div className="w-3 h-3 rounded-full bg-amber-400/70" />
                        <div className="w-3 h-3 rounded-full bg-emerald-500/70" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      {[
                        ['Liquidity Stress', 'Moderate'],
                        ['Capital Ratio', '16.4%'],
                        ['Exposure Risk', 'Elevated'],
                        ['KRI Status', 'Monitoring'],
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className="rounded-2xl border border-slate-200 bg-white/90 p-4"
                        >
                          <p className="text-xs uppercase tracking-widest text-slate-600">
                            {label}
                          </p>

                          <h3 className="mt-3 text-xl font-semibold text-slate-900">
                            {value}
                          </h3>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white/80 p-5 mb-5">
                      <div className="flex justify-between mb-4">
                        <div>
                          <p className="text-xs uppercase tracking-[0.25em] text-slate-600">
                            Prudential Trend Monitoring
                          </p>

                          <h4 className="mt-2 text-lg font-medium text-slate-900">
                            Exposure Concentration Analysis
                          </h4>
                        </div>

                        <div className="text-right">
                          <p className="text-xs text-slate-600">
                            Supervisory State
                          </p>
                          <p className="text-sm text-amber-300 mt-2">
                            Active Review
                          </p>
                        </div>
                      </div>

                      <div className="flex items-end gap-2 h-32">
                        {[42, 58, 36, 72, 48, 84, 60, 92, 70, 88].map((height, i) => (
                          <div
                            key={i}
                            className="flex-1 rounded-t-lg bg-gradient-to-t from-blue-700 via-blue-500 to-amber-300/80"
                            style={{ height: `${height}%` }}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white/80 p-5">
                      <div className="flex justify-between mb-5">
                        <div>
                          <p className="text-xs uppercase tracking-[0.25em] text-slate-600">
                            Supervisory Escalation Logic
                          </p>

                          <h4 className="mt-2 text-lg font-medium text-slate-900">
                            Corrective Action Workflow
                          </h4>
                        </div>

                        <p className="text-sm text-red-300">
                          Escalation Triggered
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-3">
                        {['Monitoring', 'Risk Detection', 'Assessment', 'Escalation'].map((step, index) => (
                          <div key={step} className="flex items-center gap-3">
                            <div className="px-4 py-3 rounded-xl border border-slate-700 bg-slate-100 text-xs uppercase tracking-widest text-slate-300 whitespace-nowrap">
                              {step}
                            </div>

                            {index !== 3 && (
                              <div className="w-6 h-[1px] bg-slate-700" />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-10 grid grid-cols-3 gap-3">
                    {['Trend Analysis', 'Risk Escalation', 'Oversight Reporting'].map((item) => (
                      <div
                        key={item}
                        className="rounded-xl border border-slate-200 bg-slate-100 px-3 py-4 text-center text-xs uppercase tracking-widest text-slate-700"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="governance" className="bg-gradient-to-b from-slate-50 to-white border-y border-slate-200 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-[1fr_1.2fr] gap-14 items-start">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-slate-600">
                Governance & Institutional Oversight
              </p>

              <h2 className="mt-6 text-5xl font-semibold leading-tight">
                Governance systems designed around accountability, control visibility, and institutional oversight.
              </h2>

              <p className="mt-8 text-slate-700 text-lg leading-8">
                Governance oversight work focused on institutional accountability,
                corruption-risk exposure assessment, internal-control evaluation,
                reporting architecture, and regulatory transparency frameworks.
              </p>
            </div>

            <div className="space-y-6">
              {governanceItems.map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-slate-200 bg-white/70 p-7"
                >
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <h3 className="text-2xl font-semibold">
                        {item.title}
                      </h3>

                      <p className="mt-4 text-slate-700 leading-7">
                        {item.description}
                      </p>
                    </div>

                    <div className="w-20 h-20 rounded-2xl border border-slate-700 bg-gradient-to-br from-violet-500/20 to-blue-500/10 flex items-center justify-center text-xs uppercase tracking-widest text-slate-700">
                      Oversight
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 rounded-[2rem] border border-slate-200 bg-gradient-to-br from-white to-slate-100 p-8 overflow-hidden">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 mb-10">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-600">
                  Institutional Accountability Architecture
                </p>
                <h3 className="mt-3 text-3xl font-semibold">
                  Governance Reporting Flow
                </h3>
              </div>

              <div className="text-slate-700 max-w-xl leading-7">
                Structured governance framework demonstrating oversight relationships,
                reporting escalation, institutional accountability, and compliance-monitoring pathways.
              </div>
            </div>

            <div className="grid md:grid-cols-5 gap-5 items-center">
              {['Public Bodies', 'Governance Reporting', 'Risk Assessment', 'Oversight Review', 'Institutional Accountability'].map((step, index) => (
                <div key={step} className="flex items-center gap-4">
                  <div className="flex-1 rounded-2xl border border-slate-700 bg-white/70 p-5 text-center min-h-[120px] flex items-center justify-center text-sm leading-6 text-slate-300">
                    {step}
                  </div>

                  {index !== 4 && (
                    <div className="hidden md:block w-10 h-[2px] bg-slate-700" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      

      <footer className="border-t border-slate-200 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-slate-600">
              Regulatory Intelligence Portfolio
            </p>
            <h3 className="mt-3 text-2xl font-semibold">
              Shanae R. McKoy
            </h3>
          </div>

          <div className="text-slate-600 text-sm leading-7 max-w-2xl text-right">
            Prudential monitoring, supervisory intelligence, governance oversight,
            macro-financial analysis, institutional accountability, and regulatory risk assessment.
          </div>
        </div>
      </footer>
    </div>
  );
}
