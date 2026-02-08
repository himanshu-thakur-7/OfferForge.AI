import { NextRequest, NextResponse } from "next/server";

interface GitHubRepo {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  html_url: string;
  fork: boolean;
}

interface GitHubUser {
  login: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  html_url: string;
  company: string | null;
  location: string | null;
  blog: string | null;
}

export async function POST(req: NextRequest) {
  try {
    const { githubUrl } = await req.json();

    if (!githubUrl) {
      return NextResponse.json(
        { error: "GitHub URL is required." },
        { status: 400 }
      );
    }

    // Extract username from URL
    const match = githubUrl.match(
      /github\.com\/([a-zA-Z0-9_-]+)\/?/
    );
    if (!match) {
      return NextResponse.json(
        { error: "Invalid GitHub URL. Expected format: https://github.com/username" },
        { status: 400 }
      );
    }

    const username = match[1];
    const headers: Record<string, string> = {
      Accept: "application/vnd.github.v3+json",
      "User-Agent": "OfferForgeAI",
    };

    // Use GitHub token if available for higher rate limits
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `token ${process.env.GITHUB_TOKEN}`;
    }

    // Fetch user profile
    const userRes = await fetch(`https://api.github.com/users/${username}`, {
      headers,
    });

    if (!userRes.ok) {
      if (userRes.status === 404) {
        return NextResponse.json(
          { error: `GitHub user "${username}" not found.` },
          { status: 404 }
        );
      }
      if (userRes.status === 403) {
        return NextResponse.json(
          { error: "GitHub API rate limit exceeded. Try again later or add a GITHUB_TOKEN." },
          { status: 429 }
        );
      }
      throw new Error(`GitHub API error: ${userRes.status}`);
    }

    const userData: GitHubUser = await userRes.json();

    // Fetch top repos (sorted by stars)
    const reposRes = await fetch(
      `https://api.github.com/users/${username}/repos?sort=stars&per_page=30&type=owner`,
      { headers }
    );

    let topRepos: {
      name: string;
      description: string;
      language: string;
      stars: number;
      url: string;
    }[] = [];

    if (reposRes.ok) {
      const reposData: GitHubRepo[] = await reposRes.json();
      topRepos = reposData
        .filter((r) => !r.fork)
        .slice(0, 10)
        .map((r) => ({
          name: r.name,
          description: r.description || "",
          language: r.language || "N/A",
          stars: r.stargazers_count,
          url: r.html_url,
        }));
    }

    // Try to fetch README from profile repo (username/username)
    let profileReadme = "";
    try {
      const readmeRes = await fetch(
        `https://api.github.com/repos/${username}/${username}/readme`,
        { headers }
      );
      if (readmeRes.ok) {
        const readmeData = await readmeRes.json();
        if (readmeData.content) {
          profileReadme = Buffer.from(readmeData.content, "base64").toString(
            "utf-8"
          );
        }
      }
    } catch {
      // Profile README is optional
    }

    return NextResponse.json({
      username: userData.login,
      name: userData.name || userData.login,
      bio: userData.bio || "",
      company: userData.company || "",
      location: userData.location || "",
      blog: userData.blog || "",
      publicRepos: userData.public_repos,
      followers: userData.followers,
      topRepos,
      profileReadme,
      profileUrl: userData.html_url,
      fetchedAt: new Date().toISOString(),
    });
  } catch (error: unknown) {
    const err = error as Error;
    console.error("GitHub fetch error:", err.message);
    return NextResponse.json(
      { error: `Failed to fetch GitHub profile: ${err.message}` },
      { status: 500 }
    );
  }
}
