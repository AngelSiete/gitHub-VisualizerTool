import { Repository } from "./types";

export const calculateMostForkedRepos = (
  repositories: Repository[],
): { repo: string; count: number }[] => {
  if (repositories.length === 0) {
    return [];
  }
  const forkedRepos = repositories
    .map((repo) => ({
      repo: repo.name, // Extract repository name
      count: repo.forkCount, // Extract number of forks
    }))
    .sort((a, b) => b.count - a.count) // Sort by fork count in descending order
    .slice(0, 5); // Take only the top 5 repositories

  return forkedRepos;
};

export const calculateMostStarredRepos = (
  repositories: Repository[],
): { repo: string; stars: number }[] => {
  if (repositories.length === 0) {
    return [];
  }

  // Transform repository data into simplified objects containing only name and star count
  const starredRepos = repositories
    .map((repo) => ({
      repo: repo.name, // Extract repository name
      stars: repo.stargazerCount, // Extract number of stars (stargazers)
    }))
    .sort((a, b) => b.stars - a.stars) // Sort by star count in descending order
    .slice(0, 5); // Take only the top 5 repositories

  return starredRepos;
};

export const calculatePopularLanguages = (
  repositories: Repository[],
): { language: string; count: number }[] => {
  if (repositories.length === 0) {
    return [];
  }
  const languageMap: { [key: string]: number } = {};
  repositories.forEach((repo) => {
    if (repo.languages.edges.length === 0) {
      return;
    }
    repo.languages.edges.forEach((language) => {
      const { name } = language.node;
      languageMap[name] = (languageMap[name] || 0) + 1;
    });
  });
  if (Object.keys(languageMap).length === 0) {
    return [];
  }
  return Object.entries(languageMap)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([language, count]) => ({ language, count }));
};
