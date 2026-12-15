import type { DiagramData } from '../../components/Diagram.astro';

// Persona Elasticsearch cluster, before and after. Facts: source of truth §1 #2, §4 (2026), §5 CS3.
export const shards: DiagramData = {
  wide: { w: 900, h: 300 },
  tall: { w: 360, h: 566 },
  zones: [
    { label: 'Before · ~52.6K shards', wide: [0, 8, 430, 284], tall: [0, 8, 360, 262] },
    { label: 'After · ~1.4K shards', wide: [460, 8, 440, 284], tall: [0, 296, 360, 262] },
  ],
  nodes: [
    { id: 'c1', label: 'Consumers', step: 1, stepFail: true, wide: [16, 62], tall: [10, 44], size: { wide: [120, 56], tall: [150, 70] } },
    { id: 'i1', label: 'One index per day', sub: '12 primaries + 1 replica', kind: 'store', step: 2, stepFail: true, wide: [236, 50], tall: [190, 44], size: { wide: [176, 80], tall: [160, 70] } },
    { id: 'k1', label: 'Kept for 3 years', sub: 'no deletion · ~5 MB each', kind: 'fail', step: 3, wide: [236, 200], tall: [190, 180], size: { wide: [176, 60], tall: [160, 60] } },
    { id: 'c2', label: 'Consumers', step: 5, wide: [476, 62], tall: [10, 332], size: { wide: [120, 56], tall: [150, 70] } },
    { id: 'i2', label: 'Indexes in retention', sub: 'stale ones removed', kind: 'store', wide: [700, 50], tall: [190, 332], size: { wide: [180, 80], tall: [160, 70] } },
    { id: 'p', label: 'Deletion policy', sub: 'retention', kind: 'core', step: 4, wide: [700, 200], tall: [190, 468], size: { wide: [180, 60], tall: [160, 60] } },
  ],
  edges: [
    { from: 'c1', to: 'i1', fail: true, label: '+ backdated', labelIn: 'wide' },
    { from: 'i1', to: 'k1', fail: true },
    { from: 'c2', to: 'i2', label: 'no backdated', labelIn: 'wide' },
    { from: 'p', to: 'i2', label: 'removes expired', labelIn: 'wide' },
  ],
};
