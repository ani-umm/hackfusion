import { Link } from "react-router-dom";

const LandingPage = () => {
  const capabilities = [
    {
      icon: "🎙️",
      badge: "Intake Agent",
      title: "Multilingual Voice & Text",
      description:
        "File grievances naturally in Marathi, Hindi, or English via voice or text. Automatically generates a structured, ready-to-route draft.",
    },
    {
      icon: "🛡️",
      badge: "Policy Guardrail",
      title: "Safety & Sensitivity Rules",
      description:
        "Uses the Category Master as the single source of truth. High-risk or sensitive cases are flagged for mandatory human review—never auto-closed.",
    },
    {
      icon: "🧠",
      badge: "RAG Case Memory",
      title: "Evidence-Backed Decisions",
      description:
        "Retrieves similar past cases from vector memory to recommend proven resolutions, routing paths, and realistic timelines.",
    },
    {
      icon: "🔗",
      badge: "Clustering Agent",
      title: "Duplicate & Incident Grouping",
      description:
        "Combines semantic, geo, and time signals to link related complaints into incident clusters—ensuring zero silent drops.",
    },
    {
      icon: "⏱️",
      badge: "Predictive AI",
      title: "Proactive SLA Breach Alerts",
      description:
        "Forecasts delays and recurring hotspots before deadlines are missed, enabling early escalation and resource reallocation.",
    },
    {
      icon: "⚡",
      badge: "Action & Tracing",
      title: "Autonomous Execution & Logs",
      description:
        "Assigns departments, updates case records, and triggers webhooks (n8n/Zapier)—with full Chain-of-Thought tracing via Langfuse/LangSmith.",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Speak or Type",
      description:
        "Submit your issue in Marathi, Hindi, or English using voice or text. The AI extracts category, location, and urgency automatically.",
    },
    {
      number: "02",
      title: "Consult Memory & Policy",
      description:
        "The agent checks past similar cases (RAG), clusters duplicates, and enforces safety rules against the official Category Master.",
    },
    {
      number: "03",
      title: "Route & Predict",
      description:
        "Assigns the right department, triggers live notifications, and monitors SLA breach risk in real time before delays occur.",
    },
    {
      number: "04",
      title: "Human-in-the-Loop Resolve",
      description:
        "Routine workflows execute autonomously, while sensitive or uncertain cases are routed to an officer with full trace evidence.",
    },
  ];

  const highlights = [
    { label: "Languages Supported", value: "3", sub: "Marathi · Hindi · English" },
    { label: "Grievance Categories", value: "30", sub: "Policy-enforced master" },
    { label: "Department Profiles", value: "20", sub: "Automated smart routing" },
    { label: "Observability", value: "100%", sub: "Live Chain-of-Thought logs" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden selection:bg-blue-100 selection:text-blue-900">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/85 backdrop-blur-lg border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-18 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white text-lg font-extrabold shadow-md shadow-blue-200 group-hover:scale-105 transition-transform">
              H
            </div>
            <div className="leading-tight">
              <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
                Hack<span className="text-blue-600">fusion</span>
              </span>
              <span className="hidden sm:block text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                Agentic Grievance AI
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a href="#capabilities" className="hover:text-blue-600 transition">
              Capabilities
            </a>
            <a href="#how-it-works" className="hover:text-blue-600 transition">
              How It Works
            </a>
            <a href="#observability" className="hover:text-blue-600 transition">
              Trust & Tracing
            </a>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-4">
            <Link
              to="/login"
              className="font-semibold text-slate-700 hover:text-blue-600 transition text-sm px-3 py-2 rounded-lg"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-blue-600 text-white font-semibold text-sm shadow-md shadow-blue-200 hover:bg-blue-700 hover:-translate-y-0.5 transition-all"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-blue-50/40 to-slate-50">
        <div className="pointer-events-none absolute -top-40 -right-40 w-[28rem] h-[28rem] bg-blue-200/40 rounded-full blur-3xl" />
        <div className="pointer-events-none absolute top-20 -left-40 w-[24rem] h-[24rem] bg-indigo-200/35 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-20 md:pt-20 md:pb-28 grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Hero Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-50 border border-blue-200/80 text-blue-700 rounded-full text-xs sm:text-sm font-semibold mb-6">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              Agentic AI Track
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight text-slate-900">
              From Submit-and-Wait to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Intelligent Redressal.
              </span>
            </h1>

            <p className="mt-6 text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl">
              An AI-powered grievance officer that understands voice and text in{" "}
              <strong className="text-slate-800">Marathi, Hindi, and English</strong>,
              retrieves similar past cases, detects duplicates, predicts SLA delays,
              and routes issues autonomously—with human review whenever risk is high.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 mt-8">
              <Link
                to="/signup"
                className="flex items-center justify-center gap-2 px-7 py-3.5 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-200/80 hover:bg-blue-700 hover:-translate-y-0.5 transition-all"
              >
                File a Grievance
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                to="/login"
                className="flex items-center justify-center gap-2 px-7 py-3.5 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold hover:border-blue-400 hover:text-blue-600 shadow-sm transition-all"
              >
                Track & Trace Case
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-500 font-medium">
              <span className="flex items-center gap-1.5">
                <span className="text-emerald-600">✓</span> Zero silent drops
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-emerald-600">✓</span> Sensitive cases never auto-closed
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-emerald-600">✓</span> Live Langfuse/LangSmith trace
              </span>
            </div>
          </div>

          {/* Live Agentic Workflow Card */}
          <div className="lg:col-span-6 w-full max-w-xl mx-auto lg:ml-auto">
            <div className="relative bg-white rounded-3xl p-5 sm:p-7 shadow-2xl shadow-slate-200/80 border border-slate-200/80">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-xl">
                    🤖
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900">
                      Agentic Triage Pipeline
                    </h3>
                    <p className="text-xs text-slate-500">
                      Case ID: GRV-2026-0412 · Live Simulation
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                  Traced
                </span>
              </div>

              {/* Voice Input Bubble */}
              <div className="bg-slate-50 border border-slate-200/70 rounded-2xl p-4 mb-4">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
                  <span className="font-semibold text-blue-700">
                    🎙️ Voice Input · Marathi Detected
                  </span>
                  <span>0:14s</span>
                </div>
                <p className="text-sm text-slate-800 italic">
                </p>
                <p className="text-xs text-slate-500 mt-1.5">
                  Auto-translated & structured →{" "}
                  <span className="font-semibold text-slate-700">
                    Water Supply / Pipeline Burst
                  </span>
                </p>
              </div>

              {/* Agent Steps */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white border border-slate-100 shadow-xs">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-base">🔗</span>
                    <div className="truncate">
                      <p className="text-xs sm:text-sm font-semibold text-slate-800 truncate">
                        Duplicate Cluster Found
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">
                        Linked with 4 nearby reports (Geo + Time)
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-[11px] font-bold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700">
                    Cluster #W-18
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white border border-slate-100 shadow-xs">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-base">🧠</span>
                    <div className="truncate">
                      <p className="text-xs sm:text-sm font-semibold text-slate-800 truncate">
                        RAG Case Memory Match
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">
                        3 similar resolved cases · Avg fix: 18 hrs
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-[11px] font-bold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700">
                    94% Match
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white border border-slate-100 shadow-xs">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-base">⏱️</span>
                    <div className="truncate">
                      <p className="text-xs sm:text-sm font-semibold text-slate-800 truncate">
                        SLA Breach Prediction
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">
                        Escalated to Water Works Dept via Webhook
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-50 text-amber-700">
                    High Priority
                  </span>
                </div>
              </div>

              {/* Footer Action */}
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">
                  Policy Check:{" "}
                  <span className="text-emerald-700 font-semibold">
                    Passed (Category Master)
                  </span>
                </span>
                <span className="text-blue-600 font-bold">
                  Inspect Trace →
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="border-y border-slate-200/80 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {highlights.map((item) => (
            <div key={item.label} className="text-center lg:text-left">
              <p className="text-3xl sm:text-4xl font-extrabold text-blue-600 tracking-tight">
                {item.value}
              </p>
              <p className="text-sm font-bold text-slate-900 mt-1">
                {item.label}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">{item.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Agentic Capabilities */}
      <section id="capabilities" className="py-20 sm:py-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-blue-600 font-bold uppercase tracking-widest text-xs sm:text-sm">
              Core Agentic Capabilities
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
              Built Like an Expert Grievance Officer
            </h2>
            <p className="text-slate-600 mt-4 leading-relaxed text-sm sm:text-base">
              Six specialized AI capabilities working together to triage, verify,
              cluster, predict, and resolve complaints transparently.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap, index) => (
              <div
                key={index}
                className="group p-7 bg-white border border-slate-200/80 rounded-2xl shadow-xs hover:shadow-xl hover:shadow-blue-100/50 hover:-translate-y-1 hover:border-blue-300 transition-all duration-300 flex flex-col"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 flex items-center justify-center text-2xl bg-blue-50 rounded-xl group-hover:bg-blue-100 transition">
                    {cap.icon}
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-700 transition">
                    {cap.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900">
                  {cap.title}
                </h3>
                <p className="text-slate-600 text-sm mt-2.5 leading-relaxed">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="bg-slate-900 text-white py-20 sm:py-24 px-5 sm:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-blue-400 font-bold uppercase tracking-widest text-xs sm:text-sm">
              Autonomous Redressal Flow
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-3 tracking-tight">
              How Every Complaint Is Handled
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step) => (
              <div
                key={step.number}
                className="relative bg-slate-800/70 p-7 rounded-2xl border border-slate-700/80 hover:border-blue-500/60 transition"
              >
                <span className="text-4xl font-extrabold text-blue-500/40">
                  {step.number}
                </span>
                <h3 className="text-lg font-bold text-white mt-4">
                  {step.title}
                </h3>
                <p className="text-slate-300 text-sm mt-2.5 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Responsible AI & Observability */}
      <section id="observability" className="py-20 sm:py-24 px-5 sm:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-blue-600 font-bold uppercase tracking-widest text-xs sm:text-sm">
              Responsible AI & Observability
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
              Transparent Decisions. Zero Black Boxes.
            </h2>
            <p className="text-slate-600 mt-4 leading-relaxed text-sm sm:text-base">
              Every routing choice, RAG citation, duplicate cluster, and policy
              check is logged end-to-end with live tracing. Sensitive cases are
              protected by strict human-in-the-loop guardrails.
            </p>

            <div className="mt-7 grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                <p className="font-bold text-sm text-slate-900">
                  🔍 Langfuse / LangSmith Traces
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  Inspectable Chain-of-Thought, tool calls, and retrieval scores.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                <p className="font-bold text-sm text-slate-900">
                  🛑 Strict Policy Enforcement
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  Sensitive grievances are escalated for human sign-off only.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-slate-950 text-slate-200 rounded-2xl p-5 sm:p-6 font-mono text-xs sm:text-sm shadow-xl border border-slate-800 overflow-x-auto">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-800 text-slate-400">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="ml-2 text-xs">agent-trace.log (live)</span>
            </div>
            <div className="space-y-2 leading-relaxed">
              <p>
                <span className="text-emerald-400">[INTAKE]</span> lang=mr · voice_to_text=ok · draft_generated
              </p>
              <p>
                <span className="text-blue-400">[POLICY]</span> category=CAT_WATER_04 · sensitive=false
              </p>
              <p>
                <span className="text-purple-400">[RAG_MEM]</span> retrieved=3 cases · confidence=0.94
              </p>
              <p>
                <span className="text-amber-400">[CLUSTER]</span> matched=4 complaints · incident_id=INC-18
              </p>
              <p>
                <span className="text-cyan-400">[ACTION]</span> dept=Water_Works · webhook_n8n=200 OK
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-5 sm:px-8 pb-20 pt-6 bg-white">
        <div className="max-w-7xl mx-auto bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 sm:p-14 text-center text-white shadow-xl shadow-blue-200/60">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Ready to Experience Intelligent Redressal?
          </h2>
          <p className="mt-4 text-blue-100 max-w-xl mx-auto leading-relaxed text-sm sm:text-base">
            Submit a complaint in your language, watch the agentic pipeline in
            action, and track resolution with full transparency.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3.5 mt-8">
            <Link
              to="/signup"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-blue-700 font-bold rounded-xl hover:bg-blue-50 hover:-translate-y-0.5 transition-all shadow-lg"
            >
              Create Account →
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-blue-500/30 border border-white/30 text-white font-bold rounded-xl hover:bg-blue-500/40 transition-all"
            >
              Officer / User Login
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 px-5 sm:px-8 py-10 border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-lg font-extrabold text-white">
              Hack<span className="text-blue-500">fusion</span>
            </span>
            <span className="text-slate-600">|</span>
            <span>Agentic AI Grievance Portal</span>
          </div>

          <p className="text-center text-xs sm:text-sm">
            © {new Date().getFullYear()} Hackfusion 4.0. Built with synthetic data for prototyping.
          </p>

          <p className="text-xs sm:text-sm text-slate-500">
            Marathi · Hindi · English
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;