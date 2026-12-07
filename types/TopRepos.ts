export interface TopRepo {
  name: string;
  stars: number;
  forks: number;
  language: string | null;
  color: string | null;
}

export interface TopReposStats {
  repos: TopRepo[];
  totalStars: number;
}

export interface TopReposRaw {
  user: {
    repositories: {
      nodes: Array<{
        name: string;
        stargazerCount: number;
        forkCount: number;
        primaryLanguage: { name: string; color: string } | null;
      }>;
    };
  };
}
