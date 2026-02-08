"use client";

import { useState, useRef } from "react";
import { useContextStore, PortfolioLink } from "@/store/contextStore";
import LLMSettings from "./LLMSettings";

export default function ContextPanel() {
  const {
    resume,
    jobDescription,
    targetCompanies,
    yearsOfExperience,
    githubUrl,
    githubData,
    portfolioLinks,
    isParsingFile,
    isFetchingProfile,
    setResume,
    setJobDescription,
    setTargetCompanies,
    setYearsOfExperience,
    setGithubUrl,
    setGithubData,
    addPortfolioLink,
    removePortfolioLink,
    setIsParsingFile,
    setIsFetchingProfile,
  } = useContextStore();

  const [fileError, setFileError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [showProfiles, setShowProfiles] = useState(false);
  const [newLinkUrl, setNewLinkUrl] = useState("");
  const [newLinkType, setNewLinkType] = useState<PortfolioLink["type"]>("portfolio");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/msword",
      "text/plain",
      "text/markdown",
    ];
    const validExtensions = [".pdf", ".docx", ".doc", ".txt", ".md"];
    const ext = file.name.toLowerCase().substring(file.name.lastIndexOf("."));

    if (!validTypes.includes(file.type) && !validExtensions.includes(ext)) {
      setFileError("Unsupported file type. Please upload PDF, DOCX, TXT, or MD.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setFileError("File too large. Maximum 10MB.");
      return;
    }

    setIsParsingFile(true);
    setFileError(null);

    try {
      if (ext === ".txt" || ext === ".md") {
        const reader = new FileReader();
        reader.onload = (event) => {
          const text = event.target?.result as string;
          setResume(text);
          setFileName(file.name);
          setIsParsingFile(false);
        };
        reader.readAsText(file);
        return;
      }

      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/parse-file", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to parse file");
      }

      setResume(data.text);
      setFileName(file.name);
    } catch (err: unknown) {
      const error = err as Error;
      setFileError(error.message);
    } finally {
      setIsParsingFile(false);
    }
  };

  const handleFetchGitHub = async () => {
    if (!githubUrl.trim()) return;

    setIsFetchingProfile(true);
    setProfileError(null);

    try {
      const response = await fetch("/api/profile/github", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ githubUrl }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error);

      setGithubData({
        username: data.username,
        name: data.name,
        bio: data.bio,
        publicRepos: data.publicRepos,
        followers: data.followers,
        topRepos: data.topRepos,
        profileUrl: data.profileUrl,
        fetchedAt: data.fetchedAt,
      });
    } catch (err: unknown) {
      const error = err as Error;
      setProfileError(error.message);
    } finally {
      setIsFetchingProfile(false);
    }
  };

  const handleAddLink = () => {
    if (!newLinkUrl.trim()) return;

    let detectedType = newLinkType;
    const url = newLinkUrl.toLowerCase();
    if (url.includes("medium.com")) {
      detectedType = "medium";
    } else if (url.includes("x.com") || url.includes("twitter.com")) {
      detectedType = "x";
    }

    const label =
      detectedType === "medium"
        ? "Medium Article"
        : detectedType === "x"
          ? "X Post"
          : detectedType === "portfolio"
            ? "Portfolio"
            : "Link";

    addPortfolioLink({
      id: `link-${Date.now()}`,
      url: newLinkUrl.trim(),
      type: detectedType,
      label,
    });

    setNewLinkUrl("");
  };

  const filledCount = [resume, jobDescription, targetCompanies, yearsOfExperience].filter(
    (v) => v.trim().length > 0
  ).length;

  const profileCount =
    [githubData].filter(Boolean).length + (portfolioLinks.length > 0 ? 1 : 0);

  return (
    <div className="h-full flex flex-col bg-gray-900/50 border-r border-gray-800">
      {/* Panel Header */}
      <div className="p-4 border-b border-gray-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-brand-600/20 flex items-center justify-center">
              <svg
                className="w-4 h-4 text-brand-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 10h16M4 14h16M4 18h16"
                />
              </svg>
            </div>
            <h2 className="text-sm font-semibold text-white">Shared Context</h2>
          </div>
          <span className="text-xs text-gray-500 bg-gray-800 px-2 py-1 rounded-full">
            {filledCount}/4 filled
          </span>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        {/* LLM Settings */}
        <LLMSettings />

        {/* Resume Upload */}
        <div className="space-y-2">
          <label className="flex items-center justify-between">
            <span className="text-xs font-medium text-gray-300 uppercase tracking-wider">
              Resume
            </span>
            <div className="flex items-center gap-2">
              {fileName && (
                <span className="text-[10px] text-green-400 bg-green-500/10 px-2 py-0.5 rounded-full border border-green-500/20">
                  📎 {fileName}
                </span>
              )}
            </div>
          </label>

          <div
            onClick={() => fileInputRef.current?.click()}
            className={`relative border-2 border-dashed rounded-xl p-3 text-center cursor-pointer transition-all ${
              isParsingFile
                ? "border-brand-500/50 bg-brand-500/5"
                : "border-gray-700 hover:border-gray-600 hover:bg-gray-800/30"
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx,.doc,.txt,.md"
              className="hidden"
              onChange={handleFileUpload}
            />

            {isParsingFile ? (
              <div className="flex items-center justify-center gap-2 py-1">
                <svg
                  className="animate-spin w-4 h-4 text-brand-400"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                <span className="text-xs text-brand-400">Parsing file...</span>
              </div>
            ) : (
              <div className="space-y-1 py-1">
                <div className="flex items-center justify-center gap-2">
                  <svg
                    className="w-4 h-4 text-gray-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                  <span className="text-xs text-gray-400">
                    Drop or click — PDF, DOCX, TXT
                  </span>
                </div>
              </div>
            )}
          </div>

          {fileError && (
            <p className="text-xs text-red-400 bg-red-500/10 px-2 py-1 rounded-lg">
              {fileError}
            </p>
          )}

          <textarea
            value={resume}
            onChange={(e) => setResume(e.target.value)}
            placeholder="Or paste your resume text here..."
            rows={5}
            className="w-full bg-gray-800/50 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500/50 resize-none transition-all"
          />
          {resume && <p className="text-xs text-gray-500">{resume.length} chars</p>}
        </div>

        {/* Job Description */}
        <div className="space-y-2">
          <label className="text-xs font-medium text-gray-300 uppercase tracking-wider">
            Job Description
          </label>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description for your target role..."
            rows={5}
            className="w-full bg-gray-800/50 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500/50 resize-none transition-all"
          />
        </div>

        {/* Target Companies */}
        <div className="space-y-2">
          <label className="text-xs font-medium text-gray-300 uppercase tracking-wider">
            Target Companies
          </label>
          <textarea
            value={targetCompanies}
            onChange={(e) => setTargetCompanies(e.target.value)}
            placeholder="e.g., Google, Stripe, Notion, Figma..."
            rows={2}
            className="w-full bg-gray-800/50 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500/50 resize-none transition-all"
          />
        </div>

        {/* Years of Experience */}
        <div className="space-y-2">
          <label className="text-xs font-medium text-gray-300 uppercase tracking-wider">
            Years of Experience
          </label>
          <input
            type="text"
            value={yearsOfExperience}
            onChange={(e) => setYearsOfExperience(e.target.value)}
            placeholder="e.g., 5"
            className="w-full bg-gray-800/50 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500/50 transition-all"
          />
        </div>

        {/* Profile Links Section */}
        <div className="space-y-3">
          <button
            onClick={() => setShowProfiles(!showProfiles)}
            className="w-full flex items-center justify-between text-xs font-medium text-gray-300 uppercase tracking-wider group"
          >
            <div className="flex items-center gap-2">
              <span>🔗 Profile & Content Links</span>
              {profileCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-green-500/10 text-green-400 text-[10px] border border-green-500/20">
                  {profileCount} connected
                </span>
              )}
            </div>
            <svg
              className={`w-4 h-4 text-gray-500 transition-transform ${
                showProfiles ? "rotate-180" : ""
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>

          {showProfiles && (
            <div className="space-y-4 animate-[fadeSlideIn_0.2s_ease-out]">
              {/* GitHub */}
              <div className="space-y-2">
                <label className="flex items-center gap-1.5 text-xs font-medium text-gray-400">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  GitHub
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    placeholder="https://github.com/username"
                    className="flex-1 bg-gray-800/50 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all"
                  />
                  <button
                    onClick={handleFetchGitHub}
                    disabled={!githubUrl.trim() || isFetchingProfile}
                    className="px-3 py-2 rounded-lg text-xs font-medium bg-gray-800 text-gray-300 hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all border border-gray-700"
                  >
                    {isFetchingProfile ? "..." : "Fetch"}
                  </button>
                </div>

                {githubData && (
                  <div className="bg-gray-800/30 border border-gray-700/50 rounded-lg p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-white">
                        {githubData.name}
                      </span>
                      <span className="text-[10px] text-green-400">✓ Connected</span>
                    </div>
                    <p className="text-[11px] text-gray-400">{githubData.bio}</p>
                    <div className="flex gap-3 text-[10px] text-gray-500">
                      <span>📦 {githubData.publicRepos} repos</span>
                      <span>👥 {githubData.followers} followers</span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {githubData.topRepos.slice(0, 4).map((r) => (
                        <span
                          key={r.name}
                          className="px-1.5 py-0.5 text-[9px] bg-gray-700/50 text-gray-400 rounded"
                        >
                          {r.name} ⭐{r.stars}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Portfolio / Articles */}
              <div className="space-y-2">
                <label className="flex items-center gap-1.5 text-xs font-medium text-gray-400">
                  📝 Portfolio & Articles
                </label>
                <p className="text-[10px] text-gray-500">
                  Add links to your portfolio, Medium articles, or X posts for richer AI
                  context.
                </p>

                <div className="flex gap-2">
                  <select
                    value={newLinkType}
                    onChange={(e) =>
                      setNewLinkType(e.target.value as PortfolioLink["type"])
                    }
                    className="bg-gray-800/50 border border-gray-700 rounded-lg px-2 py-2 text-xs text-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all"
                  >
                    <option value="portfolio">🌐 Portfolio</option>
                    <option value="medium">📝 Medium</option>
                    <option value="x">𝕏 X Post</option>
                    <option value="other">🔗 Other</option>
                  </select>
                  <input
                    type="url"
                    value={newLinkUrl}
                    onChange={(e) => setNewLinkUrl(e.target.value)}
                    placeholder="https://..."
                    onKeyDown={(e) => e.key === "Enter" && handleAddLink()}
                    className="flex-1 bg-gray-800/50 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all"
                  />
                  <button
                    onClick={handleAddLink}
                    disabled={!newLinkUrl.trim()}
                    className="px-3 py-2 rounded-lg text-xs font-medium bg-gray-800 text-gray-300 hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all border border-gray-700"
                  >
                    Add
                  </button>
                </div>

                {portfolioLinks.length > 0 && (
                  <div className="space-y-1.5">
                    {portfolioLinks.map((link) => (
                      <div
                        key={link.id}
                        className="flex items-center gap-2 bg-gray-800/30 border border-gray-700/50 rounded-lg px-3 py-2"
                      >
                        <span className="text-xs">
                          {link.type === "medium"
                            ? "📝"
                            : link.type === "x"
                              ? "𝕏"
                              : link.type === "portfolio"
                                ? "🌐"
                                : "🔗"}
                        </span>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 text-[11px] text-blue-400 hover:text-blue-300 truncate"
                        >
                          {link.url}
                        </a>
                        <button
                          onClick={() => removePortfolioLink(link.id)}
                          className="text-gray-500 hover:text-red-400 transition-colors"
                        >
                          <svg
                            className="w-3.5 h-3.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M6 18L18 6M6 6l12 12"
                            />
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {profileError && (
                <p className="text-xs text-red-400 bg-red-500/10 px-2 py-1 rounded-lg">
                  {profileError}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Tips */}
        <div className="bg-gray-800/30 border border-gray-700/50 rounded-xl p-3 space-y-2">
          <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider">
            💡 Tips
          </h3>
          <ul className="text-xs text-gray-500 space-y-1">
            <li>• Upload PDF/DOCX resumes directly</li>
            <li>• Connect GitHub for richer AI outputs</li>
            <li>• Add portfolio & article links for context</li>
            <li>• More detail = better AI output</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
