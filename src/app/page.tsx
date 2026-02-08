import Link from "next/link";

const agents = [
  {
    icon: "📄",
    title: "Resume Tailor",
    description:
      "ATS-optimized resume rewriting with keyword analysis, skills gap detection, and bullet-point improvements. Every resume uniquely tailored to the JD.",
    features: [
      "Tailored Resume Rewrite",
      "ATS Keyword Optimization",
      "Skills Gap Analysis",
      "Bullet Improvement Suggestions",
    ],
    gradient: "from-blue-500 to-cyan-500",
    bg: "bg-blue-500/5",
    border: "border-blue-500/20",
    iconBg: "bg-blue-500/10",
  },
  {
    icon: "📧",
    title: "Cold Outreach",
    description:
      "Personalized cold emails, outreach messages, recruiter follow-ups, and referral request templates with adjustable tone — formal, friendly, or assertive.",
    features: [
      "5 Personalized Cold Emails",
      "Outreach Message Templates",
      "Recruiter Follow-up",
      "Referral Request Template",
    ],
    gradient: "from-purple-500 to-pink-500",
    bg: "bg-purple-500/5",
    border: "border-purple-500/20",
    iconBg: "bg-purple-500/10",
  },
  {
    icon: "🎯",
    title: "Interview Prep",
    description:
      "Comprehensive interview preparation with likely questions, STAR-format behavioral answers, technical topics to revise, and a 30-day study plan.",
    features: [
      "Likely Interview Questions",
      "STAR-Format Answers",
      "Technical Topic Review",
      "30-Day Prep Plan",
    ],
    gradient: "from-emerald-500 to-teal-500",
    bg: "bg-emerald-500/5",
    border: "border-emerald-500/20",
    iconBg: "bg-emerald-500/10",
  },
  {
    icon: "🔍",
    title: "Research Mode",
    description:
      "AI-powered job search that analyzes your GitHub, portfolio, and resume to find matching roles, then auto-tailors your resume and outreach for each.",
    features: [
      "AI Job Matching",
      "Auto-Tailored Resumes",
      "Personalized Outreach",
      "Match Score Analysis",
    ],
    gradient: "from-amber-500 to-orange-500",
    bg: "bg-amber-500/5",
    border: "border-amber-500/20",
    iconBg: "bg-amber-500/10",
    premium: true,
  },
];

const stats = [
  { value: "10,000+", label: "Resumes Tailored" },
  { value: "94%", label: "Interview Rate Increase" },
  { value: "50,000+", label: "Outreach Emails Generated" },
  { value: "4.9★", label: "User Rating" },
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Software Engineer → Google",
    text: "I used the Resume Tailor and Interview Prep agents to prepare for my Google interview. Landed the offer in 3 weeks. The STAR-format answers were incredibly helpful.",
    avatar: "SC",
  },
  {
    name: "Marcus Johnson",
    role: "PM → Stripe",
    text: "Research Mode found jobs I didn't even know existed. It tailored my resume for each one and wrote personalized cold emails. Got 5 interviews from 8 applications.",
    avatar: "MJ",
  },
  {
    name: "Emily Rodriguez",
    role: "Designer → Figma",
    text: "The outreach agent wrote messages that actually got responses. 3 out of 5 people replied. The tone selector is genius — assertive mode works wonders.",
    avatar: "ER",
  },
];

const steps = [
  {
    step: "01",
    title: "Upload Your Resume",
    description: "Drop your PDF or DOCX resume. Connect GitHub and add portfolio links for richer AI context.",
    icon: "📤",
  },
  {
    step: "02",
    title: "Paste the Job Description",
    description: "Add the JD for your target role. The AI analyzes every requirement and keyword.",
    icon: "📋",
  },
  {
    step: "03",
    title: "Run AI Agents",
    description: "Choose an agent — Resume Tailor, Outreach, Interview Prep, or Research Mode.",
    icon: "🤖",
  },
  {
    step: "04",
    title: "Export & Apply",
    description: "Download polished PDFs, copy outreach emails, and start landing interviews.",
    icon: "🚀",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#0a0a0f]/80 border-b border-gray-800/50">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </div>
            <span className="text-lg font-bold text-white">OfferForge.AI</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-gray-400 hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm text-gray-400 hover:text-white transition-colors">How It Works</a>
            <a href="#testimonials" className="text-sm text-gray-400 hover:text-white transition-colors">Testimonials</a>
            <Link href="/pricing" className="text-sm text-gray-400 hover:text-white transition-colors">Pricing</Link>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/login" className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">
              Sign In
            </Link>
            <Link
              href="/signup"
              className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-blue-600 hover:bg-blue-500 text-white transition-all shadow-lg shadow-blue-600/20 hover:shadow-blue-500/30"
            >
              Get Started Free
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-6 lg:px-8 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/8 rounded-full blur-3xl" />
          <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-purple-500/8 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-emerald-500/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-6xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-950/50 border border-blue-800/30 text-blue-300 text-sm mb-8">
            <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
            AI-Powered Career Toolkit — Now with Research Mode
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6">
            Land Your Dream Job
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
              10x Faster With AI
            </span>
          </h1>

          <p className="text-lg lg:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10">
            Upload your resume and job description. AI agents tailor your resume,
            craft outreach emails, prep you for interviews, and even find matching
            jobs — all in one workspace. Bring your own LLM key or upgrade for hosted AI.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Link
              href="/signup"
              className="px-8 py-4 rounded-2xl text-base font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white transition-all shadow-xl shadow-blue-600/25 hover:shadow-blue-500/35 hover:scale-105"
            >
              🚀 Start Building Your Toolkit — Free
            </Link>
            <Link
              href="/workspace"
              className="px-8 py-4 rounded-2xl text-base font-medium bg-gray-800/50 hover:bg-gray-800 text-gray-300 border border-gray-700 transition-all hover:scale-105"
            >
              Try Without Signing Up →
            </Link>
          </div>

          <p className="text-sm text-gray-500">
            No credit card required · Free forever tier · Upgrade anytime
          </p>

          {/* Hero Screenshot / Mockup */}
          <div className="mt-16 relative">
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent z-10 pointer-events-none" />
            <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-1 shadow-2xl shadow-black/50 max-w-5xl mx-auto">
              <div className="bg-gray-900 rounded-xl overflow-hidden">
                {/* Mock browser bar */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-800">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/60" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                    <div className="w-3 h-3 rounded-full bg-green-500/60" />
                  </div>
                  <div className="flex-1 flex justify-center">
                    <div className="px-4 py-1 bg-gray-800 rounded-lg text-xs text-gray-500">
                      localhost:3000/workspace
                    </div>
                  </div>
                </div>
                {/* Mock 3-panel layout */}
                <div className="flex h-80">
                  <div className="w-1/4 border-r border-gray-800 p-4 space-y-3">
                    <div className="h-3 w-20 rounded bg-gray-700/50" />
                    <div className="h-16 rounded-lg bg-gray-800/50 border border-gray-700/30" />
                    <div className="h-3 w-24 rounded bg-gray-700/50" />
                    <div className="h-12 rounded-lg bg-gray-800/50 border border-gray-700/30" />
                    <div className="h-3 w-16 rounded bg-gray-700/50" />
                    <div className="h-8 rounded-lg bg-gray-800/50 border border-gray-700/30" />
                  </div>
                  <div className="flex-1 border-r border-gray-800 p-4 space-y-3">
                    <div className="flex gap-2 mb-4">
                      <div className="px-4 py-2 rounded-lg bg-blue-600/20 text-xs text-blue-400">📄 Resume</div>
                      <div className="px-4 py-2 rounded-lg bg-gray-800 text-xs text-gray-500">📧 Outreach</div>
                      <div className="px-4 py-2 rounded-lg bg-gray-800 text-xs text-gray-500">🎯 Interview</div>
                      <div className="px-4 py-2 rounded-lg bg-gray-800 text-xs text-gray-500">🔍 Research</div>
                    </div>
                    <div className="space-y-2">
                      <div className="h-3 w-full rounded bg-gray-700/30" />
                      <div className="h-3 w-5/6 rounded bg-gray-700/30" />
                      <div className="h-3 w-4/6 rounded bg-gray-700/30" />
                    </div>
                    <div className="h-10 rounded-xl bg-blue-600/30 border border-blue-600/30 flex items-center justify-center text-xs text-blue-400">
                      🚀 Generate Tailored Resume
                    </div>
                  </div>
                  <div className="w-1/3 p-4 space-y-3">
                    <div className="h-3 w-16 rounded bg-gray-700/50" />
                    <div className="h-40 rounded-lg bg-gray-800/30 border border-gray-700/30 p-3 space-y-2">
                      <div className="h-2 w-full rounded bg-blue-500/20" />
                      <div className="h-2 w-5/6 rounded bg-blue-500/20" />
                      <div className="h-2 w-4/6 rounded bg-blue-500/20" />
                      <div className="h-2 w-full rounded bg-blue-500/20" />
                      <div className="h-2 w-3/6 rounded bg-blue-500/20" />
                    </div>
                    <div className="flex gap-2">
                      <div className="flex-1 h-8 rounded-lg bg-gray-800 border border-gray-700/30" />
                      <div className="flex-1 h-8 rounded-lg bg-blue-600/30 border border-blue-600/30" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-12 border-y border-gray-800/50">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 px-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features / Agents Section */}
      <section id="features" className="py-24 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/50 border border-purple-800/30 text-purple-300 text-xs font-medium mb-4">
              4 Specialized AI Agents
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Everything you need to land the job
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Each agent is a specialist, trained to produce one type of career
              artifact with expert-level quality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {agents.map((agent) => (
              <div
                key={agent.title}
                className={`group relative rounded-2xl ${agent.bg} border ${agent.border} p-6 transition-all hover:shadow-xl hover:shadow-black/20 hover:-translate-y-1`}
              >
                {agent.premium && (
                  <div className="absolute top-4 right-4 px-2 py-0.5 rounded-full text-[10px] font-bold bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-400 border border-amber-500/30 uppercase tracking-wider">
                    Premium
                  </div>
                )}

                <div className={`w-14 h-14 rounded-2xl ${agent.iconBg} flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform`}>
                  {agent.icon}
                </div>

                <h3 className="text-xl font-semibold text-white mb-2">
                  {agent.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                  {agent.description}
                </p>

                <div className="grid grid-cols-2 gap-2">
                  {agent.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-1.5 text-xs text-gray-300">
                      <svg className="w-3.5 h-3.5 text-green-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* New Features Banner */}
      <section className="py-16 px-6 lg:px-8 bg-gradient-to-r from-blue-950/30 via-purple-950/20 to-emerald-950/30 border-y border-gray-800/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/50 border border-emerald-800/30 text-emerald-300 text-xs font-medium mb-4">
              ✨ New Features
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">
              More than just text input
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 text-center">
              <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-3xl mx-auto mb-4">
                📎
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">PDF & DOCX Upload</h3>
              <p className="text-sm text-gray-400">
                Drop your resume in PDF or DOCX format. Our parser extracts text
                automatically — no copy-paste needed.
              </p>
            </div>

            <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 text-center">
              <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center text-3xl mx-auto mb-4">
                🔗
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">GitHub & Portfolio</h3>
              <p className="text-sm text-gray-400">
                Connect your GitHub, Medium articles, and portfolio links. AI uses
                your background for richer, more personalized outputs.
              </p>
            </div>

            <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 text-center">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 flex items-center justify-center text-3xl mx-auto mb-4">
                🤖
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Research Mode</h3>
              <p className="text-sm text-gray-400">
                AI finds matching jobs, tailors your resume for each, and writes
                personalized outreach — fully automated.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              How it works
            </h2>
            <p className="text-gray-400">Four simple steps to your next interview</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <div key={s.step} className="relative text-center">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-full h-px bg-gradient-to-r from-gray-700 to-transparent" />
                )}
                <div className="w-16 h-16 rounded-2xl bg-gray-800 border border-gray-700 flex items-center justify-center text-3xl mx-auto mb-4 relative z-10">
                  {s.icon}
                </div>
                <div className="text-xs font-bold text-blue-400 mb-2">
                  STEP {s.step}
                </div>
                <h3 className="text-base font-semibold text-white mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-6 lg:px-8 bg-gray-900/20 border-y border-gray-800/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Loved by job seekers
            </h2>
            <p className="text-gray-400">See what people are building with our agents</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-gray-900/80 border border-gray-800 rounded-2xl p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-gray-300 leading-relaxed mb-4">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-24 px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Start free, pay when you&apos;re ready
          </h2>
          <p className="text-gray-400 mb-8">
            Generate unlimited outputs for free. Only pay to export — or upgrade
            for unlimited access.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-5">
              <div className="text-2xl font-bold text-white">$0</div>
              <div className="text-sm text-gray-400 mt-1">Free — BYO Key</div>
              <div className="text-xs text-gray-500 mt-2">All agents, bring your own LLM key</div>
            </div>
            <div className="bg-gray-900 border-2 border-blue-500/50 rounded-xl p-5 shadow-lg shadow-blue-500/10">
              <div className="text-2xl font-bold text-white">$19<span className="text-sm text-gray-400">/mo</span></div>
              <div className="text-sm text-blue-400 mt-1">Pro Plan</div>
              <div className="text-xs text-gray-500 mt-2">Hosted AI + unlimited exports</div>
            </div>
            <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-5">
              <div className="text-2xl font-bold text-white">$49<span className="text-sm text-gray-400">/mo</span></div>
              <div className="text-sm text-gray-400 mt-1">Premium</div>
              <div className="text-xs text-gray-500 mt-2">Full automation + BYO discount</div>
            </div>
          </div>

          <Link
            href="/pricing"
            className="text-sm text-blue-400 hover:text-blue-300 font-medium"
          >
            Compare plans in detail →
          </Link>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center bg-gradient-to-r from-blue-950/40 via-purple-950/30 to-blue-950/40 border border-blue-800/30 rounded-3xl p-12">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to land your dream job?
          </h2>
          <p className="text-gray-400 mb-8">
            Join thousands of job seekers using AI to get more interviews, better
            offers, and faster results.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/signup"
              className="px-8 py-4 rounded-2xl text-base font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white transition-all shadow-xl shadow-blue-600/25"
            >
              Get Started Free →
            </Link>
            <Link
              href="/workspace"
              className="px-8 py-4 rounded-2xl text-base font-medium text-gray-300 hover:text-white transition-all"
            >
              Try it now — no sign up
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-800/50 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                </div>
                <span className="text-sm font-bold text-white">OfferForge.AI</span>
              </div>
              <p className="text-xs text-gray-500">
                AI-powered career toolkit for modern job seekers.
              </p>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Product</h4>
              <div className="space-y-2">
                <Link href="/workspace" className="block text-sm text-gray-500 hover:text-gray-300">Workspace</Link>
                <Link href="/pricing" className="block text-sm text-gray-500 hover:text-gray-300">Pricing</Link>
                <a href="#features" className="block text-sm text-gray-500 hover:text-gray-300">Features</a>
              </div>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Agents</h4>
              <div className="space-y-2">
                <span className="block text-sm text-gray-500">Resume Tailor</span>
                <span className="block text-sm text-gray-500">Cold Outreach</span>
                <span className="block text-sm text-gray-500">Interview Prep</span>
                <span className="block text-sm text-gray-500">Research Mode</span>
              </div>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Account</h4>
              <div className="space-y-2">
                <Link href="/login" className="block text-sm text-gray-500 hover:text-gray-300">Sign In</Link>
                <Link href="/signup" className="block text-sm text-gray-500 hover:text-gray-300">Sign Up</Link>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-800/50 flex items-center justify-between">
            <p className="text-xs text-gray-600">
              © 2026 OfferForge.AI. Built with Next.js, Tailwind CSS, and Multi-Provider AI.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-xs text-gray-600">Privacy</span>
              <span className="text-xs text-gray-600">Terms</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
