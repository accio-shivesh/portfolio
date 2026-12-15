import type { DiagramData } from '../../components/Diagram.astro';

// Home-page snapshot of the AI Search path (simplified from diagrams/ai-search.ts).
export const hero: DiagramData = {
  wide: { w: 560, h: 300 },
  tall: { w: 340, h: 312 },
  nodes: [
    { id: 'app', label: 'Query', sub: 'Xstream Play', wide: [0, 40], tall: [110, 10], size: { wide: [104, 58], tall: [120, 52] } },
    { id: 'api', label: 'LLM intent', sub: 'AI Search API', step: 1, wide: [150, 40], tall: [110, 90], size: { wide: [110, 58], tall: [120, 52] } },
    { id: 'nf', label: 'Niffler', sub: 'tool executor', kind: 'core', step: 2, wide: [306, 40], tall: [110, 170], size: { wide: [110, 58], tall: [120, 52] } },
    { id: 'tools', label: '3–4 tools', sub: 'in parallel', step: 3, wide: [456, 40], tall: [110, 250], size: { wide: [104, 58], tall: [120, 52] } },
    { id: 'tr', label: 'Trending', sub: 'fallback', kind: 'fail', step: 4, wide: [306, 196], tall: [244, 170], size: { wide: [110, 58], tall: [96, 52] } },
  ],
  edges: [
    { from: 'app', to: 'api' },
    { from: 'api', to: 'nf' },
    { from: 'nf', to: 'tools' },
    { from: 'nf', to: 'tr', fail: true, label: 'critical timeout', labelIn: 'wide' },
  ],
  notes: [
    { text: 'NORMAL PATH · < 300 MS', wide: [0, 22] },
    { text: 'ONLY WHEN A CRITICAL DOWNSTREAM TIMES OUT', fail: true, wide: [0, 286] },
  ],
};
