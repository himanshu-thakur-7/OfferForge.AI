# 🔥 OfferForge.AI

A full-stack AI agent micro-frontend workspace that helps job seekers generate monetizable career outputs — tailored resumes, cold outreach emails, interview prep kits, ## 🔗 Profile Integration

### GitHub
- P## 💰 Monetization

### Pricing Tiers (via Polar.sh)

| Plan | Price | Features |
|---|---|---|
| **Free** | $0/mo | All agents (BYO LLM key required), pay-per-export |
| **Pro** | $19/mo | Hosted AI, unlimited exports, Research Mode |
| **Premium** | $49/mo | Everything + 20% BYO-key discount, auto-apply, dedicated support |

### Pay-Per-Export Model

1. Users generate outputs **free** (with their own LLM key)
2. Outputs are displayed with a **blur overlay**
3. "Unlock Export" button triggers **Polar.sh checkout**
4. After payment → unlock PDF download, clipboard copy, editable text

> Configure Polar.sh checkout URLs in `.env.local` to go live. Falls back to dev-mode simulation.rofile URL → auto-fetches:
  - Bio, location, company, followers
  - Top repositories (sorted by stars)
  - Profile README content
- Uses optional `GITHUB_TOKEN` for higher rate limits

### Portfolio & Articles
- Add links to your portfolio, Medium articles, or X posts
- Auto-detects link type from URL
- Links are included in agent prompts for richer, more personalized AI output

## 🧠 Multi-Provider LLM Support

Users can bring their own LLM key to use any supported provider:

| Provider | Model | API Key Format |
|---|---|---|
| **OpenAI** | gpt-4o-mini | `sk-...` |
| **Google** | gemini-2.0-flash | AI Studio key |
| **Anthropic** | claude-sonnet-4-20250514 | `sk-ant-...` |
| **xAI** | grok-3-mini | xAI key |

- **Free users**: Must provide their own key
- **Pro/Premium users**: Hosted AI included (server-side OpenAI key)
- **Premium users**: 20% discount when using their own keyI-powered job research.

![Next.js](https://img.shields.io/badge/Next.js_14-black?style=flat&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=flat&logo=firebase&logoColor=black)

## ✨ Features

- **4 AI Agents** — Resume Tailor, Cold Outreach, Interview Prep, and Premium Research Mode
- **Multi-Provider LLM Support** — OpenAI, Google Gemini, Anthropic Claude, xAI Grok — users bring their own key
- **PDF / DOCX / TXT resume upload** — drag-and-drop or click to upload, server-side text extraction
- **GitHub & Portfolio integration** — enrich AI context with your GitHub profile and portfolio/article links (Medium, X)
- **Premium Research Mode** — AI-powered job search, match scoring, and auto-tailored applications
- **Firebase Authentication** — Google and GitHub OAuth + email/password sign-in
- **3-tier pricing via Polar.sh** — Free (BYO key) / Pro ($19/mo, hosted AI) / Premium ($49/mo, 20% BYO discount)
- **Landing page + Auth** — polished marketing site, login/signup flows, pricing page
- **PDF Export** — branded, clean PDF reports for all agent outputs
- **Token usage tracking** — real-time token counter per agent run
- **Paywall overlay** — pay-per-export model with blur gate

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- OpenAI API key

### Setup

```bash
# 1. Clone/navigate to the project
cd job-hunt-agent-workspace

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.example .env.local
# Edit .env.local and add your OpenAI API key

# 4. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

| Variable | Required | Default | Description |
|---|---|---|---|
| `OPENAI_API_KEY` | No | — | Server-side OpenAI key (fallback for premium users) |
| `OPENAI_MODEL` | No | `gpt-4o-mini` | OpenAI model to use |
| `GITHUB_TOKEN` | No | — | GitHub PAT — increases rate limit from 60→5000 req/hr |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | ✅ Yes | — | Firebase API key |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | ✅ Yes | — | Firebase auth domain |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | ✅ Yes | — | Firebase project ID |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | No | — | Firebase storage bucket |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | No | — | Firebase messaging sender ID |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | ✅ Yes | — | Firebase app ID |
| `NEXT_PUBLIC_POLAR_PRO_CHECKOUT_URL` | No | — | Polar.sh Pro plan checkout URL |
| `NEXT_PUBLIC_POLAR_PREMIUM_CHECKOUT_URL` | No | — | Polar.sh Premium plan checkout URL |
| `NEXT_PUBLIC_POLAR_EXPORT_CHECKOUT_URL` | No | — | Polar.sh single export checkout URL |

## 🏗️ Architecture

### 3-Panel Workspace Layout

```
┌──────────────────┬──────────────────┬──────────────┐
│                  │                  │              │
│  Shared Context  │   Active Agent   │   Outputs    │
│                  │   (Tabbed UI)    │   (Paywall)  │
│                  │                  │              │
│  • Resume Upload │  • Resume Tailor │  • Preview   │
│    (PDF/DOCX/TXT)│  • Outreach      │  • Edit      │
│  • JD            │  • Interview Prep│  • Export PDF │
│  • Companies     │  • Research ⭐   │  • Copy      │
│  • YoE           │                  │              │
│  • GitHub Link   │                  │              │
│  • Portfolio     │                  │              │
│  • LLM Settings  │                  │              │
│                  │                  │              │
└──────────────────┴──────────────────┴──────────────┘
```

### Micro-Frontend Agent Architecture

Each agent is a self-contained module:

```
/agents
  /resume-tailor
    ResumeTailorAgent.tsx   # UI form
    prompt.ts              # Prompt templates
  /outreach
    OutreachAgent.tsx
    prompt.ts
  /interview-prep
    InterviewPrepAgent.tsx
    prompt.ts
  /research                # ⭐ Premium
    ResearchAgent.tsx
    prompt.ts
```

Agents communicate ONLY via shared Zustand store — zero direct coupling.

### File Structure

```
/src
  /app
    page.tsx                        # Marketing landing page
    layout.tsx                      # Root layout
    globals.css                     # Global styles + animations
    /workspace/page.tsx             # Main workspace page
    /login/page.tsx                 # Login page
    /signup/page.tsx                # Signup page
    /pricing/page.tsx               # 3-tier pricing page
    /api
      /agents
        /resume-tailor/route.ts     # Resume tailor API
        /outreach/route.ts          # Outreach API
        /interview-prep/route.ts    # Interview prep API
        /research/route.ts          # Research mode API (search + tailor)
      /parse-file/route.ts          # PDF/DOCX/TXT text extraction
      /profile
        /github/route.ts            # GitHub profile fetcher
  /agents                           # Micro-frontend modules
    /resume-tailor
    /outreach
    /interview-prep
    /research
  /components
    WorkspaceLayout.tsx              # 3-panel layout + auth header
    ContextPanel.tsx                 # Left panel (upload, profiles)
    AgentTabs.tsx                    # Middle panel tabs (4 agents)
    OutputPanel.tsx                  # Right panel
    PaywallOverlay.tsx               # Payment gate (Polar.sh)
    ExportModal.tsx                  # Export success modal
    LLMSettings.tsx                  # Multi-provider LLM key config
    AuthProvider.tsx                 # Firebase auth state listener
    LoadingSkeleton.tsx              # Loading states
    TokenIndicator.tsx               # Token usage meter
  /lib
    llm.ts                          # Multi-provider LLM abstraction (OpenAI/Google/Anthropic/xAI)
    firebase.ts                     # Firebase app + auth config
    pdf.ts                          # PDF export utilities
  /store
    contextStore.ts                 # Zustand global state
```

## 🤖 Agents

### 1. Resume Tailor Agent
- **Inputs**: Resume + Job Description + optional GitHub/Portfolio links
- **Outputs**: Tailored rewrite, ATS keywords, skills gap analysis, bullet improvements

### 2. Cold Outreach Agent
- **Inputs**: Target companies + Resume highlights + Role type + optional GitHub/Portfolio
- **Outputs**: 5 cold emails, outreach message, recruiter follow-up, referral request
- **Extra**: Tone selector (Formal / Friendly / Assertive)

### 3. Interview Prep Agent
- **Inputs**: Job Description + Years of experience
- **Outputs**: 15-20 likely questions, STAR-format answers, technical topics, 30-day prep plan

### 4. Premium Research Mode ⭐
- **Inputs**: Resume + Job preferences (from shared context)
- **Outputs**: 6 matching job postings with match scores → per-job tailored resume + outreach
- **Flow**: Search → Review matches → Tailor for specific job → Track application status
- **Gated**: Requires Pro or Premium plan

## 📂 Resume Upload

Supports multiple file formats via server-side text extraction:

| Format | Parser | Max Size |
|---|---|---|
| `.pdf` | pdf-parse | 10 MB |
| `.docx` / `.doc` | mammoth | 10 MB |
| `.txt` / `.md` | Direct read | 10 MB |

Drag-and-drop or click to upload. Extracted text auto-populates the resume field.

## � Profile Integration

### GitHub
- Paste your GitHub profile URL → auto-fetches:
  - Bio, location, company, followers
  - Top repositories (sorted by stars)
  - Profile README content
- Uses optional `GITHUB_TOKEN` for higher rate limits

### LinkedIn
- Paste your LinkedIn URL → attempts automated scraping
- Falls back to manual paste (LinkedIn blocks automated access)
- Parsed text is injected into agent prompts for richer context

## �💰 Monetization

### Pricing Tiers

| Plan | Price | Features |
|---|---|---|
| **Free** | $0/mo | 3 agent runs/day, basic export |
| **Pro** | $19/mo | Unlimited runs, Research Mode, priority |
| **Premium** | $49/mo | Everything + auto-apply, dedicated support |

### Pay-Per-Export Model

1. Users generate outputs **free**
2. Outputs are displayed with a **blur overlay**
3. "Unlock Export" button triggers **Stripe Payment Link**
4. After payment → unlock PDF download, clipboard copy, editable text

> Currently simulated — replace the Stripe Payment Link placeholder in `.env.local` with a real Stripe Payment Link to go live.

## 📄 PDF Export

Clean branded PDF reports including:
- Agent name & timestamp
- User context summary
- Full generated output
- Page-level branding headers/footers
- Proper typography and section formatting

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 14 (App Router) | Framework |
| React 18 | UI |
| TypeScript 5 | Type safety |
| Tailwind CSS 3.4 | Styling |
| Zustand 5 | State management |
| Firebase Auth | Google + GitHub OAuth, email/password |
| OpenAI SDK | OpenAI + xAI (Grok) integration |
| Google Generative AI | Gemini integration |
| Anthropic SDK | Claude integration |
| pdf-parse | PDF text extraction |
| mammoth | DOCX text extraction |
| jsPDF + html2canvas | PDF generation |
| Polar.sh | Payments & subscriptions |

## 📝 Development Notes

- **No database** — all state is in-memory via Zustand
- **Firebase auth** — Google + GitHub OAuth, email/password sign-up/in
- **Multi-provider LLM** — users bring their own key; premium users get hosted AI
- **Polar.sh payments** — checkout links for subscriptions and per-export purchases
- **No websockets** — standard request/response
- **Modular** — each agent is independently deployable
- Optimized for **speed and clarity**, not scale

## 🗺️ Roadmap / Next Steps

- [ ] Database persistence (Prisma + PostgreSQL)
- [ ] Browserbase integration for auto-fill applications
- [ ] Resume versioning and history
- [ ] Multi-language support
- [ ] Polar.sh webhook for plan verification
- [ ] Usage analytics dashboard

## License

MIT
