import { getProductBySlug } from './products';

export interface ProductLiveStats {
  slug: string;
  nugetDownloads: number | null;
  nugetVersion: string | null;
  githubStars: number | null;
  githubForks: number | null;
  githubOpenIssues: number | null;
  pushedAt: string | null;
  source: 'live' | 'partial' | 'fallback';
  fetchedAt: string;
}

const FETCH_TIMEOUT_MS = 4500;

async function fetchJsonWithTimeout<T>(
  url: string,
  headers: Record<string, string> = {}
): Promise<T | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const res = await fetch(url, {
      headers: {
        Accept: 'application/json',
        'User-Agent': 'MinimDev-Web-Portal/1.0',
        ...headers,
      },
      next: { revalidate: 3600 },
      signal: controller.signal,
    });

    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

interface NuGetSearchResponse {
  data?: Array<{
    id?: string;
    version?: string;
    totalDownloads?: number;
  }>;
}

interface GitHubRepoResponse {
  stargazers_count?: number;
  forks_count?: number;
  open_issues_count?: number;
  pushed_at?: string;
}

export async function fetchProductLiveStats(
  slug: string
): Promise<ProductLiveStats | null> {
  const product = getProductBySlug(slug);
  if (!product) return null;

  const githubHeaders: Record<string, string> = {};
  if (process.env.GITHUB_TOKEN) {
    githubHeaders.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const [nugetData, githubData] = await Promise.all([
    product.nugetPackageId
      ? fetchJsonWithTimeout<NuGetSearchResponse>(
          `https://azuresearch-usnc.nuget.org/query?q=packageid:${encodeURIComponent(
            product.nugetPackageId
          )}&prerelease=true&take=1`
        )
      : Promise.resolve(null),
    product.githubRepo
      ? fetchJsonWithTimeout<GitHubRepoResponse>(
          `https://api.github.com/repos/${product.githubRepo}`,
          githubHeaders
        )
      : Promise.resolve(null),
  ]);

  const matchedNuget = nugetData?.data?.find(
    (entry) =>
      entry.id?.toLowerCase() === product.nugetPackageId?.toLowerCase()
  ) ?? nugetData?.data?.[0];

  const expectsNuget = Boolean(product.nugetPackageId);
  const expectsGithub = Boolean(product.githubRepo);
  const hasNuget = typeof matchedNuget?.totalDownloads === 'number';
  const hasGithub = typeof githubData?.stargazers_count === 'number';

  let source: 'live' | 'partial' | 'fallback' = 'fallback';
  if ((!expectsNuget || hasNuget) && (!expectsGithub || hasGithub) && (hasNuget || hasGithub)) {
    source = 'live';
  } else if (hasNuget || hasGithub) {
    source = 'partial';
  }

  return {
    slug: product.slug,
    nugetDownloads: hasNuget ? (matchedNuget?.totalDownloads ?? null) : null,
    nugetVersion: matchedNuget?.version ?? product.version,
    githubStars: hasGithub ? (githubData?.stargazers_count ?? null) : null,
    githubForks: typeof githubData?.forks_count === 'number' ? githubData.forks_count : null,
    githubOpenIssues:
      typeof githubData?.open_issues_count === 'number'
        ? githubData.open_issues_count
        : null,
    pushedAt: githubData?.pushed_at ?? null,
    source,
    fetchedAt: new Date().toISOString(),
  };
}
