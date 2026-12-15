import type { DiagramData } from '../../components/Diagram.astro';

// AI Search request path. Facts: source of truth §4 (2026) and §5 CS1.
export const aiSearch: DiagramData = {
  wide: { w: 950, h: 380 },
  tall: { w: 360, h: 470 },
  zones: [{ label: '3–4 tools, in parallel', wide: [758, 8, 186, 282] }],
  nodes: [
    { id: 'app', label: 'Xstream Play app', wide: [0, 124], tall: [105, 10] },
    { id: 'api', label: 'AI Search API', sub: 'page & message IDs', step: 1, wide: [190, 124], tall: [105, 95] },
    { id: 'gw', label: 'ML gateway', sub: 'intent', step: 2, wide: [380, 124], tall: [105, 180] },
    { id: 'nf', label: 'Niffler\nLLM tool executor', sub: 'Quarkus · Java 21', kind: 'core', step: 3, wide: [570, 30], tall: [105, 265], size: { wide: [150, 250], tall: [150, 72] } },
    { id: 't1', label: 'Search & reco', step: 4, wide: [780, 36], size: { wide: [140, 50] } },
    { id: 't2', label: 'Sports', wide: [780, 100], size: { wide: [140, 50] } },
    { id: 't3', label: 'Live TV', wide: [780, 164], size: { wide: [140, 50] } },
    { id: 't4', label: 'Watch history', wide: [780, 228], size: { wide: [140, 50] } },
    { id: 'tools', label: '3–4 tools, in parallel', sub: 'search & reco · sports · Live TV · watch history', step: 4, tall: [10, 390], size: { tall: [340, 64] } },
    { id: 'cache', label: 'Cache', kind: 'store', step: 5, wide: [400, 230], tall: [0, 275], size: { wide: [120, 50], tall: [92, 52] } },
    { id: 'tr', label: 'Trending\nfallback', kind: 'fail', step: 6, wide: [600, 318], tall: [268, 275], size: { wide: [120, 56], tall: [92, 52] } },
    { id: 'kafka', label: 'Kafka', sub: 'message IDs', kind: 'store', step: 7, wide: [190, 290], tall: [268, 95], size: { tall: [92, 52] } },
  ],
  edges: [
    { from: 'app', to: 'api' },
    { from: 'api', to: 'gw' },
    { from: 'gw', to: 'nf' },
    { from: 'nf', to: 't1' },
    { from: 'nf', to: 't2' },
    { from: 'nf', to: 't3' },
    { from: 'nf', to: 't4' },
    { from: 'nf', to: 'tools', label: 'limit + breaker each', labelIn: 'tall' },
    { from: 'nf', to: 'cache' },
    { from: 'nf', to: 'tr', fail: true, label: 'critical timeout', labelIn: 'wide', labelAt: { wide: [554, 305] } },
    { from: 'api', to: 'kafka' },
  ],
  notes: [{ text: 'limit + breaker each', wide: [758, 305] }],
};
