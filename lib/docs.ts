import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { ARCHITECTURE_LAYERS, PRODUCTS } from './products';

export interface DocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface DocMeta {
  productSlug: string;
  slug: string;
  title: string;
  description: string;
  section: string;
  order: number;
  updatedAt: string;
  readingTimeMinutes: number;
}

export interface DocPage extends DocMeta {
  content: string;
  headings: DocHeading[];
}

export interface SearchIndexItem {
  id: string;
  kind: 'Product' | 'Docs' | 'Architecture';
  title: string;
  subtitle: string;
  href: string;
  productName?: string;
  keywords: string;
}

const DOCS_ROOT = path.join(process.cwd(), 'content', 'docs');

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/`([^`]+)`/g, '$1')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

export function extractHeadings(markdown: string): DocHeading[] {
  const lines = markdown.split('\n');
  const headings: DocHeading[] = [];
  let inCodeBlock = false;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (line.startsWith('```')) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const match = /^(#{2,3})\s+(.+)$/.exec(line);
    if (match) {
      const level = match[1].length as 2 | 3;
      const text = match[2].replace(/`([^`]+)`/g, '$1').trim();
      headings.push({
        id: slugifyHeading(text),
        text,
        level,
      });
    }
  }

  return headings;
}

function estimateReadingMinutes(markdown: string): number {
  const words = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function getDocsForProduct(productSlug: string): DocMeta[] {
  const productDir = path.join(DOCS_ROOT, productSlug);
  if (!fs.existsSync(productDir)) {
    return [];
  }

  const files = fs
    .readdirSync(productDir)
    .filter((file) => file.endsWith('.md'));

  const docs = files.map((file): DocMeta => {
    const slug = file.replace(/\.md$/, '');
    const fullPath = path.join(productDir, file);
    const raw = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(raw);

    return {
      productSlug,
      slug,
      title: String(data.title ?? slug),
      description: String(data.description ?? ''),
      section: String(data.section ?? 'Documentation'),
      order: Number(data.order ?? 99),
      updatedAt: String(data.updatedAt ?? '2026-03-14'),
      readingTimeMinutes: estimateReadingMinutes(content),
    };
  });

  return docs.sort((a, b) => a.order - b.order);
}

export function getDocPage(productSlug: string, slug: string): DocPage | null {
  const safeProduct = productSlug.replace(/[^a-z0-9-]/gi, '');
  const safeSlug = slug.replace(/[^a-z0-9-]/gi, '');
  const fullPath = path.join(DOCS_ROOT, safeProduct, `${safeSlug}.md`);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const raw = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(raw);

  return {
    productSlug: safeProduct,
    slug: safeSlug,
    title: String(data.title ?? safeSlug),
    description: String(data.description ?? ''),
    section: String(data.section ?? 'Documentation'),
    order: Number(data.order ?? 99),
    updatedAt: String(data.updatedAt ?? '2026-03-14'),
    readingTimeMinutes: estimateReadingMinutes(content),
    content,
    headings: extractHeadings(content),
  };
}

export function getAllDocParams(): Array<{ product: string; slug: string }> {
  const params: Array<{ product: string; slug: string }> = [];
  for (const product of PRODUCTS) {
    if (!product.hasDocs) continue;
    const docs = getDocsForProduct(product.slug);
    for (const doc of docs) {
      params.push({ product: product.slug, slug: doc.slug });
    }
  }
  return params;
}

export function getGroupedDocs(productSlug: string): Array<{
  section: string;
  items: DocMeta[];
}> {
  const docs = getDocsForProduct(productSlug);
  const groups = new Map<string, DocMeta[]>();

  for (const doc of docs) {
    const existing = groups.get(doc.section) ?? [];
    existing.push(doc);
    groups.set(doc.section, existing);
  }

  return Array.from(groups.entries()).map(([section, items]) => ({
    section,
    items,
  }));
}

export function buildSearchIndex(): SearchIndexItem[] {
  const items: SearchIndexItem[] = [];

  for (const product of PRODUCTS) {
    items.push({
      id: `product-${product.slug}`,
      kind: 'Product',
      title: product.name,
      subtitle: product.tagline,
      href: `/products/${product.slug}`,
      productName: product.shortName,
      keywords: [
        product.name,
        product.shortName,
        product.category,
        product.ecosystem,
        product.status,
        ...product.highlights,
      ].join(' '),
    });

    if (product.hasDocs) {
      const docs = getDocsForProduct(product.slug);
      for (const doc of docs) {
        const full = getDocPage(product.slug, doc.slug);
        const headingWords = full?.headings.map((h) => h.text).join(' ') ?? '';
        items.push({
          id: `doc-${product.slug}-${doc.slug}`,
          kind: 'Docs',
          title: doc.title,
          subtitle: doc.description,
          href: `/docs/${product.slug}/${doc.slug}`,
          productName: product.shortName,
          keywords: [
            doc.title,
            doc.section,
            doc.description,
            product.name,
            headingWords,
          ].join(' '),
        });
      }
    }
  }

  for (const layer of ARCHITECTURE_LAYERS) {
    items.push({
      id: `arch-${layer.id}`,
      kind: 'Architecture',
      title: `${layer.name} (${layer.projectPattern})`,
      subtitle: layer.summary,
      href: `/architecture#${layer.id}`,
      productName: 'Clean Architecture',
      keywords: [
        layer.name,
        layer.projectPattern,
        ...layer.technologies,
        ...layer.responsibilities,
      ].join(' '),
    });
  }

  return items;
}
