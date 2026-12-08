import * as Plot from '@observablehq/plot';

type Spec = {
  data: Record<string, any>[];
  x: string;
  y: string;
  series?: string;
  mark: 'line' | 'bar';
  xType: 'year' | 'date' | 'category';
  yLabel?: string;
  seriesNames: string[];
};

const token = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

function draw(el: HTMLElement) {
  const s: Spec = JSON.parse(el.dataset.chart!);
  const width = el.clientWidth;
  if (!width) return;

  const ink = token('--ink');
  const muted = token('--muted');
  const rule = token('--rule');
  const paper = token('--paper');
  const first = token('--series-1');
  const range = s.seriesNames.map((_, i) => token(`--series-${i + 1}`));

  const data =
    s.xType === 'date' ? s.data.map((d) => ({ ...d, [s.x]: new Date(d[s.x]) })) : s.data;
  const { x, y, series: z } = s;
  const directLabels = s.mark === 'line' && !!z && width >= 480;
  const fmtX = (v: any) =>
    s.xType === 'date' ? v.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : v;
  const title = (d: any) =>
    `${z ? d[z] + '\n' : ''}${fmtX(d[x])}: ${Number(d[y]).toLocaleString('en-US')}`;
  const tip = { fill: paper, stroke: rule, fontSize: 13, lineHeight: 1.3 };

  const marks: any[] = [
    Plot.gridY({ stroke: rule, strokeOpacity: 1 }),
    Plot.ruleY([0], { stroke: muted }),
  ];

  if (s.mark === 'bar') {
    marks.push(
      Plot.barY(data, { x, y, fill: z ?? first, insetLeft: 1, insetRight: 1 }),
      Plot.tip(data, Plot.pointerX({ x, y, title, ...tip })),
    );
  } else {
    marks.push(
      Plot.ruleX(data, Plot.pointerX({ x, stroke: muted, strokeDasharray: '2,3' })),
      Plot.lineY(data, { x, y, z, stroke: z ?? first, strokeWidth: 2 }),
      Plot.dot(data, Plot.pointer({ x, y, fill: z ?? first, r: 4.5, stroke: paper, strokeWidth: 2 })),
    );
    if (directLabels) {
      marks.push(
        Plot.text(data, Plot.selectLast({ x, y, z, text: z, textAnchor: 'start', dx: 8, fill: ink })),
      );
    }
    marks.push(Plot.tip(data, Plot.pointer({ x, y, title, ...tip })));
  }

  // Bars: label every nth category so the labels never run together.
  const cats = [...new Set(data.map((d) => d[x]))];
  const every = Math.ceil((cats.length * 44) / (width - 56));
  const barTicks = cats.filter((_, i) => i % every === 0);

  const plot = Plot.plot({
    width,
    height: Math.max(280, Math.min(400, width * 0.52)),
    marginLeft: 44,
    marginRight: directLabels ? 84 : 12,
    marginTop: 24,
    style: {
      background: 'transparent',
      color: muted,
      fontFamily: token('--sans'),
      fontSize: '12.5px',
    },
    x: {
      label: null,
      tickSize: 0,
      tickPadding: 8,
      ...(s.xType === 'year' && s.mark === 'line' ? { tickFormat: 'd' } : {}),
      ...(s.mark === 'bar' ? { ticks: barTicks } : {}),
    },
    y: { label: s.yLabel ?? null, tickSize: 0, nice: true, zero: s.mark === 'bar' },
    color: z ? { domain: s.seriesNames, range } : undefined,
    marks,
  });

  el.replaceChildren(plot);
}

export function renderCharts() {
  const els = document.querySelectorAll<HTMLElement>('[data-chart]:not([data-ready])');
  if (!els.length) return;
  const resize = new ResizeObserver((entries) => {
    for (const e of entries) draw(e.target as HTMLElement);
  });
  els.forEach((el) => {
    el.dataset.ready = '';
    resize.observe(el);
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () =>
    document.querySelectorAll<HTMLElement>('[data-chart]').forEach(draw),
  );
}
