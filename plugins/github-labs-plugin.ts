import type {LoadContext, Plugin} from '@docusaurus/types';

export type LabRepository = {
  name: string;
  description: string;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stargazersCount: number;
  updatedAt: string;
  topics: string[];
  createdAt: string;
};

type GitHubRepo = {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  topics?: string[];
  created_at: string;
  private: boolean;
};

const GITHUB_USER = 'victorfpereira';
const PLUGIN_NAME = 'github-labs-plugin';

async function fetchLabRepos(): Promise<LabRepository[]> {
  const headers: HeadersInit = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };

  const token = process.env.GITHUB_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(
    `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`,
    {headers},
  );

  if (!response.ok) {
    throw new Error(
      `GitHub API: ${response.status} ${response.statusText}`,
    );
  }

  const repos = (await response.json()) as GitHubRepo[];

  return repos
    .filter((repo) => !repo.private && repo.name.endsWith('-lab'))
    .map((repo) => ({
      name: repo.name,
      description: repo.description?.trim() || 'Sem descrição.',
      htmlUrl: repo.html_url,
      homepage: repo.homepage?.trim() || null,
      language: repo.language,
      stargazersCount: repo.stargazers_count,
      updatedAt: repo.updated_at,
      topics: repo.topics ?? [],
      createdAt: repo.created_at,
    }))
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    );
}

export default function githubLabsPlugin(
  _context: LoadContext,
): Plugin<LabRepository[]> {
  return {
    name: PLUGIN_NAME,
    async loadContent() {
      return fetchLabRepos();
    },
    async contentLoaded({content, actions}) {
      actions.setGlobalData({labs: content});
    },
  };
}

export {PLUGIN_NAME};