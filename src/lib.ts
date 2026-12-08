import { getCollection } from 'astro:content';

const datasets = import.meta.glob('./data/*.json', { eager: true, import: 'default' });

/** Load a JSON dataset from src/data/ by file name, without the extension. */
export function dataset(name: string): Record<string, any>[] {
  const rows = datasets[`./data/${name}.json`];
  if (!rows) throw new Error(`No dataset named "${name}" in src/data/`);
  return rows as Record<string, any>[];
}

const live = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;
const newest = (a: any, b: any) => b.data.date.valueOf() - a.data.date.valueOf();

export const allProjects = async () => (await getCollection('projects', live)).sort(newest);
export const allWriting = async () => (await getCollection('writing', live)).sort(newest);

export const monthYear = (d: Date) =>
  d.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
export const fullDate = (d: Date) =>
  d.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
