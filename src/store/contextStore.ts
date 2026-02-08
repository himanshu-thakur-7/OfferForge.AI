import { create } from "zustand";

export type AgentType = "resume-tailor" | "outreach" | "interview-prep" | "research";

export type LLMProvider = "openai" | "google" | "anthropic" | "xai";

export interface AgentOutput {
  agentType: AgentType;
  agentName: string;
  content: string;
  timestamp: string;
  isUnlocked: boolean;
}

export interface GitHubData {
  username: string;
  name: string;
  bio: string;
  publicRepos: number;
  followers: number;
  topRepos: {
    name: string;
    description: string;
    language: string;
    stars: number;
    url: string;
  }[];
  profileUrl: string;
  fetchedAt: string;
}

export interface PortfolioLink {
  id: string;
  url: string;
  type: "portfolio" | "medium" | "x" | "other";
  label: string;
}

export interface JobPosting {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  url: string;
  matchScore: number;
  tailoredResume?: string;
  outreachEmail?: string;
  status: "found" | "tailoring" | "ready" | "applied";
}

export interface LLMConfig {
  provider: LLMProvider;
  apiKey: string;
}

export interface UserAuth {
  isLoggedIn: boolean;
  uid: string;
  email: string;
  name: string;
  plan: "free" | "pro" | "premium";
  avatarUrl?: string;
}

interface ContextState {
  // User inputs
  resume: string;
  jobDescription: string;
  targetCompanies: string;
  yearsOfExperience: string;

  // Profile links
  githubUrl: string;
  githubData: GitHubData | null;
  portfolioLinks: PortfolioLink[];
  isParsingFile: boolean;
  isFetchingProfile: boolean;

  // LLM Config
  llmConfig: LLMConfig | null;

  // Agent state
  activeAgent: AgentType;
  isGenerating: boolean;

  // Outputs
  outputs: Record<AgentType, AgentOutput | null>;

  // Research mode
  jobPostings: JobPosting[];
  isResearching: boolean;

  // Payment state
  unlockedAgents: Set<AgentType>;

  // Token usage (mocked)
  tokensUsed: number;

  // Auth
  user: UserAuth;

  // Actions
  setResume: (resume: string) => void;
  setJobDescription: (jd: string) => void;
  setTargetCompanies: (companies: string) => void;
  setYearsOfExperience: (years: string) => void;

  setGithubUrl: (url: string) => void;
  setGithubData: (data: GitHubData | null) => void;
  setPortfolioLinks: (links: PortfolioLink[]) => void;
  addPortfolioLink: (link: PortfolioLink) => void;
  removePortfolioLink: (id: string) => void;
  setIsParsingFile: (v: boolean) => void;
  setIsFetchingProfile: (v: boolean) => void;

  setLlmConfig: (config: LLMConfig | null) => void;

  setActiveAgent: (agent: AgentType) => void;
  setIsGenerating: (loading: boolean) => void;
  setOutput: (agentType: AgentType, output: AgentOutput) => void;

  setJobPostings: (postings: JobPosting[]) => void;
  updateJobPosting: (id: string, update: Partial<JobPosting>) => void;
  setIsResearching: (v: boolean) => void;

  unlockAgent: (agentType: AgentType) => void;
  addTokens: (count: number) => void;

  login: (uid: string, email: string, name: string, plan?: "free" | "pro" | "premium", avatarUrl?: string) => void;
  logout: () => void;
  upgradePlan: (plan: "pro" | "premium") => void;

  hasContextFilled: () => boolean;
  getProfileContext: () => string;
  getLlmConfigForRequest: () => { provider: string; apiKey: string } | null;
  canUseAI: () => boolean;
}

export const useContextStore = create<ContextState>((set, get) => ({
  resume: "",
  jobDescription: "",
  targetCompanies: "",
  yearsOfExperience: "",

  githubUrl: "",
  githubData: null,
  portfolioLinks: [],
  isParsingFile: false,
  isFetchingProfile: false,

  llmConfig: null,

  activeAgent: "resume-tailor",
  isGenerating: false,

  outputs: {
    "resume-tailor": null,
    outreach: null,
    "interview-prep": null,
    research: null,
  },

  jobPostings: [],
  isResearching: false,

  unlockedAgents: new Set<AgentType>(),
  tokensUsed: 0,

  user: {
    isLoggedIn: false,
    uid: "",
    email: "",
    name: "",
    plan: "free",
  },

  setResume: (resume) => set({ resume }),
  setJobDescription: (jd) => set({ jobDescription: jd }),
  setTargetCompanies: (companies) => set({ targetCompanies: companies }),
  setYearsOfExperience: (years) => set({ yearsOfExperience: years }),

  setGithubUrl: (url) => set({ githubUrl: url }),
  setGithubData: (data) => set({ githubData: data }),
  setPortfolioLinks: (links) => set({ portfolioLinks: links }),
  addPortfolioLink: (link) =>
    set((state) => ({ portfolioLinks: [...state.portfolioLinks, link] })),
  removePortfolioLink: (id) =>
    set((state) => ({
      portfolioLinks: state.portfolioLinks.filter((l) => l.id !== id),
    })),
  setIsParsingFile: (v) => set({ isParsingFile: v }),
  setIsFetchingProfile: (v) => set({ isFetchingProfile: v }),

  setLlmConfig: (config) => set({ llmConfig: config }),

  setActiveAgent: (agent) => set({ activeAgent: agent }),
  setIsGenerating: (loading) => set({ isGenerating: loading }),

  setOutput: (agentType, output) =>
    set((state) => ({
      outputs: { ...state.outputs, [agentType]: output },
    })),

  setJobPostings: (postings) => set({ jobPostings: postings }),
  updateJobPosting: (id, update) =>
    set((state) => ({
      jobPostings: state.jobPostings.map((jp) =>
        jp.id === id ? { ...jp, ...update } : jp
      ),
    })),
  setIsResearching: (v) => set({ isResearching: v }),

  unlockAgent: (agentType) =>
    set((state) => {
      const newSet = new Set(state.unlockedAgents);
      newSet.add(agentType);
      const currentOutput = state.outputs[agentType];
      return {
        unlockedAgents: newSet,
        outputs: {
          ...state.outputs,
          [agentType]: currentOutput
            ? { ...currentOutput, isUnlocked: true }
            : null,
        },
      };
    }),

  addTokens: (count) =>
    set((state) => ({ tokensUsed: state.tokensUsed + count })),

  login: (uid, email, name, plan = "free", avatarUrl) =>
    set({
      user: { isLoggedIn: true, uid, email, name, plan, avatarUrl },
    }),

  logout: () =>
    set({
      user: { isLoggedIn: false, uid: "", email: "", name: "", plan: "free" },
      llmConfig: null,
    }),

  upgradePlan: (plan) =>
    set((state) => ({
      user: { ...state.user, plan },
    })),

  hasContextFilled: () => {
    const state = get();
    return (
      state.resume.trim().length > 0 && state.jobDescription.trim().length > 0
    );
  },

  getProfileContext: () => {
    const state = get();
    let context = "";

    if (state.githubData) {
      const gh = state.githubData;
      context += `\n## GITHUB PROFILE:\n`;
      context += `Username: ${gh.username}\nName: ${gh.name}\nBio: ${gh.bio}\n`;
      context += `Public Repos: ${gh.publicRepos} | Followers: ${gh.followers}\n`;
      context += `Top Repositories:\n`;
      gh.topRepos.forEach((r) => {
        context += `- ${r.name}: ${r.description || "No description"} (${r.language || "N/A"}, ⭐ ${r.stars})\n`;
      });
    }

    if (state.portfolioLinks.length > 0) {
      context += `\n## PORTFOLIO & CONTENT LINKS:\n`;
      state.portfolioLinks.forEach((link) => {
        context += `- [${link.type.toUpperCase()}] ${link.label || link.url}: ${link.url}\n`;
      });
    }

    return context;
  },

  getLlmConfigForRequest: () => {
    const state = get();
    if (state.llmConfig && state.llmConfig.apiKey.trim()) {
      return {
        provider: state.llmConfig.provider,
        apiKey: state.llmConfig.apiKey,
      };
    }
    return null;
  },

  canUseAI: () => {
    const state = get();
    // Can use AI if: user has their own LLM key, OR user is premium (uses our key)
    const hasOwnKey = !!(state.llmConfig && state.llmConfig.apiKey.trim());
    const isPremium = state.user.plan === "premium";
    return hasOwnKey || isPremium;
  },
}));
