import {
  CHANGELOG_RELEASES,
  PRODUCTS,
  type ChangeType,
  type ChangelogItem,
  type ChangelogRelease,
  type Product,
} from './products';

const FETCH_TIMEOUT_MS = 5000;

interface NuGetQueryResponse {
  data?: Array<{
    id?: string;
    versions?: Array<{
      version?: string;
    }>;
  }>;
}

interface GitHubReleaseResponse {
  tag_name?: string;
  name?: string;
  body?: string;
  published_at?: string;
  prerelease?: boolean;
  draft?: boolean;
  html_url?: string;
}

interface GitHubCommitResponse {
  sha?: string;
  html_url?: string;
  commit?: {
    message?: string;
    author?: {
      date?: string;
    };
  };
}

async function fetchTextWithTimeout(
  url: string,
  headers: Record<string, string> = {}
): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'MinimDev-Web-Portal/1.0',
        ...headers,
      },
      next: { revalidate: 3600 },
      signal: controller.signal,
    });
    if (!res.ok) return null;
    return await res.text();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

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

function cleanMarkdownText(input: string): string {
  return input
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function mapHeadingToChangeType(heading: string): ChangeType {
  const lower = heading.toLowerCase();
  if (lower.includes('fix')) return 'Fixed';
  if (lower.includes('add')) return 'Added';
  return 'Changed';
}

function mapCommitPrefixToChangeType(subject: string): ChangeType {
  const lower = subject.toLowerCase();
  if (lower.startsWith('fix')) return 'Fixed';
  if (lower.startsWith('feat') || lower.startsWith('initial')) return 'Added';
  return 'Changed';
}

function stripConventionalPrefix(subject: string): string {
  return subject
    .replace(/^(feat|fix|docs|chore|refactor|perf|ci|build)(\([^)]+\))?:\s*/i, '')
    .replace(/^./, (ch) => ch.toUpperCase());
}

function extractHeadlineTitle(changes: ChangelogItem[], fallbackVersion: string): string {
  if (changes.length === 0) return `Release ${fallbackVersion}`;
  const first = changes[0].text;
  const separatorMatch = first.match(/^([^—–:\-]+)[—–:]/);
  if (separatorMatch && separatorMatch[1].trim().length >= 8 && separatorMatch[1].trim().length <= 72) {
    return separatorMatch[1].trim();
  }
  return first.length <= 76 ? first : `${first.slice(0, 73).trimEnd()}...`;
}

function parseKeepAChangelog(
  markdown: string,
  product: Product,
  nugetVersions: Set<string>,
  releaseUrlsByTag: Map<string, string>
): ChangelogRelease[] {
  const lines = markdown.split(/\r?\n/);
  const releases: ChangelogRelease[] = [];

  // Extract reference compare links at the bottom of CHANGELOG.md (e.g., [1.5.3]: https://...)
  const compareLinks = new Map<string, string>();
  for (const line of lines) {
    const linkMatch = /^\[([^\]]+)\]:\s*(https?:\/\/\S+)$/.exec(line.trim());
    if (linkMatch) {
      compareLinks.set(linkMatch[1].toLowerCase(), linkMatch[2]);
    }
  }

  let currentVersion: string | null = null;
  let currentDate = '';
  let currentSection: ChangeType = 'Changed';
  let currentChanges: ChangelogItem[] = [];
  let inCodeBlock = false;
  let skipSection = false;

  const flushRelease = () => {
    if (!currentVersion || currentChanges.length === 0) return;

    const cleanVersion = currentVersion.replace(/^v/i, '');
    const isPrerelease = /-(alpha|beta|rc|preview)/i.test(cleanVersion);
    const hasNuget = nugetVersions.has(cleanVersion.toLowerCase());
    const tagKey = `v${cleanVersion}`.toLowerCase();
    const githubUrl =
      releaseUrlsByTag.get(tagKey) ??
      compareLinks.get(cleanVersion.toLowerCase()) ??
      (product.githubUrl ? `${product.githubUrl}/blob/main/CHANGELOG.md` : undefined);
    const nugetUrl =
      hasNuget && product.nugetPackageId
        ? `https://www.nuget.org/packages/${product.nugetPackageId}/${cleanVersion}`
        : undefined;

    const title = extractHeadlineTitle(currentChanges, `v${cleanVersion}`);
    const summaryParts = currentChanges
      .slice(0, 2)
      .map((item) => item.text);
    const summary =
      summaryParts.length > 0
        ? summaryParts[0].length > 160
          ? `${summaryParts[0].slice(0, 157).trimEnd()}...`
          : summaryParts[0]
        : `Release v${cleanVersion} from GitHub CHANGELOG.md.`;

    releases.push({
      id: `${product.slug}-${cleanVersion.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      productSlug: product.slug,
      productName: product.name,
      version: `v${cleanVersion}`,
      date: currentDate || '2026-01-01',
      title,
      summary,
      changes: currentChanges,
      sourceLabel: hasNuget ? 'GitHub & NuGet' : 'GitHub CHANGELOG',
      githubUrl,
      nugetUrl,
      isPrerelease,
    });
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();

    if (trimmed.startsWith('```')) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    // Match ## [1.9.0] - 2026-10-30 or ## [1.7.0-rc2] - 2026-10-20
    const versionMatch = /^##\s+\[?v?([0-9]+\.[0-9]+\.[0-9]+(?:-[a-zA-Z0-9.-]+)?)\]?(?:\s*[-–—]\s*([0-9]{4}-[0-9]{2}-[0-9]{2}))?/.exec(
      trimmed
    );
    if (versionMatch) {
      flushRelease();
      currentVersion = versionMatch[1];
      currentDate = versionMatch[2] ?? '';
      currentSection = 'Changed';
      currentChanges = [];
      skipSection = false;
      continue;
    }

    if (!currentVersion) continue;

    const sectionMatch = /^###\s+(.+)$/.exec(trimmed);
    if (sectionMatch) {
      const heading = sectionMatch[1].trim();
      const lower = heading.toLowerCase();
      if (lower.includes('migration') || lower.includes('architecture notes')) {
        skipSection = true;
      } else {
        skipSection = false;
        currentSection = mapHeadingToChangeType(heading);
      }
      continue;
    }

    if (skipSection) continue;

    // Capture top-level bullets (- text) cleanly; fold important sub-bullets into concise context when top-level is short
    const topBulletMatch = /^-\s+(.+)$/.exec(rawLine);
    if (topBulletMatch) {
      const cleaned = cleanMarkdownText(topBulletMatch[1]);
      if (cleaned) {
        currentChanges.push({
          type: currentSection,
          text: cleaned,
        });
      }
    }
  }

  flushRelease();
  return releases;
}

function groupCommitsAsChangelog(
  commits: GitHubCommitResponse[],
  product: Product
): ChangelogRelease[] {
  const byDate = new Map<
    string,
    Array<{
      sha: string;
      url: string;
      subject: string;
      bodyBullets: string[];
      type: ChangeType;
    }>
  >();

  for (const commit of commits) {
    const message = commit.commit?.message?.trim();
    const date = commit.commit?.author?.date?.slice(0, 10);
    const sha = commit.sha?.slice(0, 7);
    if (!message || !date || !sha) continue;

    const msgLines = message.split(/\r?\n/);
    const subject = msgLines[0].trim();
    // Skip pure merge commits
    if (/^Merge (pull request|branch)/i.test(subject)) continue;

    const bodyBullets = msgLines
      .slice(1)
      .map((l) => l.trim())
      .filter((l) => l.startsWith('- '))
      .map((l) => cleanMarkdownText(l.slice(2)))
      .filter(Boolean);

    const list = byDate.get(date) ?? [];
    list.push({
      sha,
      url: commit.html_url ?? `${product.githubUrl}/commit/${sha}`,
      subject,
      bodyBullets,
      type: mapCommitPrefixToChangeType(subject),
    });
    byDate.set(date, list);
  }

  const releases: ChangelogRelease[] = [];

  for (const [date, dayCommits] of byDate.entries()) {
    const primary = dayCommits[0];
    const title = stripConventionalPrefix(primary.subject);
    const changes: ChangelogItem[] = [];

    for (const c of dayCommits) {
      if (c.bodyBullets.length > 0) {
        for (const bullet of c.bodyBullets) {
          changes.push({
            type: mapCommitPrefixToChangeType(bullet.startsWith('Fix') ? 'fix' : c.subject),
            text: bullet,
          });
        }
      } else {
        changes.push({
          type: c.type,
          text: stripConventionalPrefix(c.subject),
        });
      }
    }

    const summary =
      dayCommits.length === 1
        ? `Commit ${primary.sha} on main branch.`
        : `${dayCommits.length} commits pushed to main (latest: ${primary.sha}).`;

    releases.push({
      id: `${product.slug}-${date}-${primary.sha}`,
      productSlug: product.slug,
      productName: product.name,
      version: `commit ${primary.sha}`,
      date,
      title,
      summary,
      changes,
      sourceLabel: 'GitHub Commits',
      githubUrl: primary.url,
      isPrerelease: false,
    });
  }

  return releases;
}

async function fetchProductChangelog(
  product: Product,
  githubHeaders: Record<string, string>
): Promise<ChangelogRelease[]> {
  if (!product.githubRepo) {
    return CHANGELOG_RELEASES.filter((r) => r.productSlug === product.slug);
  }

  const [changelogMd, nugetRes, githubReleases] = await Promise.all([
    fetchTextWithTimeout(
      `https://raw.githubusercontent.com/${product.githubRepo}/main/CHANGELOG.md`
    ),
    product.nugetPackageId
      ? fetchJsonWithTimeout<NuGetQueryResponse>(
          `https://azuresearch-usnc.nuget.org/query?q=packageid:${encodeURIComponent(
            product.nugetPackageId
          )}&prerelease=true&take=1`
        )
      : Promise.resolve(null),
    fetchJsonWithTimeout<GitHubReleaseResponse[]>(
      `https://api.github.com/repos/${product.githubRepo}/releases?per_page=30`,
      githubHeaders
    ),
  ]);

  const nugetVersions = new Set<string>();
  const matchedNuget =
    nugetRes?.data?.find(
      (entry) =>
        entry.id?.toLowerCase() === product.nugetPackageId?.toLowerCase()
    ) ?? nugetRes?.data?.[0];

  for (const v of matchedNuget?.versions ?? []) {
    if (v.version) nugetVersions.add(v.version.toLowerCase());
  }

  const releaseUrlsByTag = new Map<string, string>();
  for (const rel of githubReleases ?? []) {
    if (rel.tag_name && rel.html_url && !rel.draft) {
      releaseUrlsByTag.set(rel.tag_name.toLowerCase(), rel.html_url);
    }
  }

  // 1. Prefer official CHANGELOG.md from repository
  if (changelogMd) {
    const parsed = parseKeepAChangelog(
      changelogMd,
      product,
      nugetVersions,
      releaseUrlsByTag
    );
    if (parsed.length > 0) {
      return parsed;
    }
  }

  // 2. Fallback to GitHub Releases if repo has releases without CHANGELOG.md
  if (githubReleases && githubReleases.length > 0) {
    const mapped: ChangelogRelease[] = githubReleases
      .filter((r) => !r.draft && r.tag_name)
      .map((r) => {
        const tag = r.tag_name!;
        const cleanVer = tag.replace(/^v/i, '');
        const bodyLines = (r.body ?? '')
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter((l) => l.startsWith('- ') || l.startsWith('* '))
          .map((l) => cleanMarkdownText(l.slice(2)))
          .filter(Boolean);

        return {
          id: `${product.slug}-${tag.toLowerCase()}`,
          productSlug: product.slug,
          productName: product.name,
          version: tag.startsWith('v') ? tag : `v${tag}`,
          date: r.published_at?.slice(0, 10) ?? '2026-01-01',
          title: r.name || tag,
          summary: `Published GitHub release ${tag}.`,
          changes:
            bodyLines.length > 0
              ? bodyLines.map((text) => ({ type: 'Changed' as ChangeType, text }))
              : [{ type: 'Added' as ChangeType, text: `Released ${tag} on GitHub.` }],
          sourceLabel: nugetVersions.has(cleanVer.toLowerCase())
            ? 'GitHub & NuGet'
            : 'GitHub Release',
          githubUrl: r.html_url,
          nugetUrl:
            nugetVersions.has(cleanVer.toLowerCase()) && product.nugetPackageId
              ? `https://www.nuget.org/packages/${product.nugetPackageId}/${cleanVer}`
              : undefined,
          isPrerelease: Boolean(r.prerelease),
        };
      });

    if (mapped.length > 0) return mapped;
  }

  // 3. For repos without CHANGELOG.md or GitHub Releases yet (e.g. ArchStudio Scaffolder),
  //    sync directly from GitHub commit history on main
  const commits = await fetchJsonWithTimeout<GitHubCommitResponse[]>(
    `https://api.github.com/repos/${product.githubRepo}/commits?per_page=30`,
    githubHeaders
  );

  if (commits && commits.length > 0) {
    const grouped = groupCommitsAsChangelog(commits, product);
    if (grouped.length > 0) return grouped;
  }

  // 4. Static real snapshot fallback if GitHub is temporarily unreachable
  return CHANGELOG_RELEASES.filter((r) => r.productSlug === product.slug);
}

export async function fetchAllChangelogs(): Promise<ChangelogRelease[]> {
  const githubHeaders: Record<string, string> = {};
  if (process.env.GITHUB_TOKEN) {
    githubHeaders.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const perProduct = await Promise.all(
    PRODUCTS.map((product) => fetchProductChangelog(product, githubHeaders))
  );

  const combined = perProduct.flat();

  // Sort chronologically descending (newest date first)
  return combined.sort((a, b) => {
    const dateCompare = b.date.localeCompare(a.date);
    if (dateCompare !== 0) return dateCompare;
    return b.version.localeCompare(a.version, undefined, { numeric: true });
  });
}
