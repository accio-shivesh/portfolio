import type { DiagramData } from '../../components/Diagram.astro';

// Real-time search pipeline. Facts: source of truth §4 (2025, 2026) and §5 CS2.
export const realtimeSearch: DiagramData = {
  wide: { w: 900, h: 372 },
  tall: { w: 360, h: 392 },
  zones: [{ label: 'Ranking surfaces', wide: [690, 30, 200, 240] }],
  nodes: [
    { id: 'apps', label: 'Xstream apps', sub: 'search events', step: 1, wide: [0, 125], tall: [105, 10] },
    { id: 'kc', label: 'Kafka', sub: 'classic search events', kind: 'store', step: 2, wide: [180, 70], tall: [10, 100], size: { wide: [150, 56], tall: [160, 52] } },
    { id: 'ka', label: 'Kafka', sub: 'AI search events', kind: 'store', wide: [180, 180], tall: [190, 100], size: { wide: [150, 56], tall: [160, 52] } },
    { id: 'fl', label: 'Flink job', sub: 'sessions · live CTR', kind: 'core', step: 3, wide: [400, 50], tall: [100, 195], size: { wide: [160, 200], tall: [160, 70] } },
    { id: 'rs', label: 'RocksDB\nstate', kind: 'store', step: 4, wide: [400, 296], tall: [0, 204], size: { wide: [160, 56], tall: [90, 52] } },
    { id: 'cp', label: 'Checkpoints', sub: 'and savepoints', kind: 'store', step: 5, wide: [620, 296], tall: [270, 204], size: { wide: [170, 56], tall: [90, 52] } },
    { id: 'c1', label: 'Top Results', step: 6, wide: [710, 60], size: { wide: [160, 50] } },
    { id: 'c2', label: 'Grid ranking', wide: [710, 130], size: { wide: [160, 50] } },
    { id: 'c3', label: 'CTR experiments', wide: [710, 200], size: { wide: [160, 50] } },
    { id: 'cons', label: 'Ranking surfaces', sub: 'Top Results · grid · CTR experiments', step: 6, tall: [10, 310], size: { tall: [340, 60] } },
  ],
  edges: [
    { from: 'apps', to: 'kc' },
    { from: 'apps', to: 'ka' },
    { from: 'kc', to: 'fl' },
    { from: 'ka', to: 'fl' },
    { from: 'fl', to: 'rs' },
    { from: 'rs', to: 'cp', only: 'wide' },
    { from: 'fl', to: 'cp', only: 'tall' },
    { from: 'fl', to: 'c1' },
    { from: 'fl', to: 'c2' },
    { from: 'fl', to: 'c3' },
    { from: 'fl', to: 'cons' },
  ],
};
