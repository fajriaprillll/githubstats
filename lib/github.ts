export interface GitHubUser {
  login: string;
  id: number;
  avatar_url: string;
  html_url: string;
  name: string | null;
  company: string | null;
  blog: string | null;
  location: string | null;
  bio: string | null;
  twitter_username: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  pushed_at?: string;
  updated_at?: string;
}

export interface LanguageStat {
  name: string;
  count: number;
  percentage: number;
}

export interface GitHubStatsData {
  user: GitHubUser;
  repos: GitHubRepo[];
  stats: {
    totalStars: number;
    totalForks: number;
    topLanguages: LanguageStat[];
    topRepos: GitHubRepo[];
  };
}

export class GitHubAPIError extends Error {
  status: number;
  
  constructor(message: string, status: number) {
    super(message);
    this.name = "GitHubAPIError";
    this.status = status;
  }
}

export async function fetchGitHubStats(username: string): Promise<GitHubStatsData> {
  const cleanUsername = username.trim();
  if (!cleanUsername) {
    throw new Error("Username cannot be empty");
  }

  // Fetch user profile
  const userRes = await fetch(`https://api.github.com/users/${cleanUsername}`);
  if (!userRes.ok) {
    if (userRes.status === 404) {
      throw new GitHubAPIError("User not found", 404);
    }
    if (userRes.status === 403) {
      throw new GitHubAPIError("GitHub API rate limit exceeded. Please try again later.", 403);
    }
    throw new GitHubAPIError(`Failed to fetch user profile: ${userRes.statusText}`, userRes.status);
  }
  const user: GitHubUser = await userRes.json();

  // Fetch user repositories (up to 100)
  const reposRes = await fetch(
    `https://api.github.com/users/${cleanUsername}/repos?per_page=100&sort=updated`
  );
  if (!reposRes.ok) {
    if (reposRes.status === 403) {
      throw new GitHubAPIError("GitHub API rate limit exceeded. Please try again later.", 403);
    }
    throw new GitHubAPIError(`Failed to fetch repositories: ${reposRes.statusText}`, reposRes.status);
  }
  const repos: GitHubRepo[] = await reposRes.json();

  // Compute Stats
  let totalStars = 0;
  let totalForks = 0;
  const languageCounts: Record<string, number> = {};

  repos.forEach((repo) => {
    totalStars += repo.stargazers_count;
    totalForks += repo.forks_count;
    
    if (repo.language) {
      languageCounts[repo.language] = (languageCounts[repo.language] || 0) + 1;
    }
  });

  // Calculate Language Percentages
  const totalReposWithLanguage = Object.values(languageCounts).reduce((a, b) => a + b, 0);
  const topLanguages: LanguageStat[] = Object.entries(languageCounts)
    .map(([name, count]) => ({
      name,
      count,
      percentage: totalReposWithLanguage > 0 ? Math.round((count / totalReposWithLanguage) * 100) : 0,
    }))
    .sort((a, b) => b.count - a.count);

  // Top 5 repos by stars
  const topRepos = [...repos]
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 5);

  return {
    user,
    repos,
    stats: {
      totalStars,
      totalForks,
      topLanguages,
      topRepos,
    },
  };
}
