import type { DiagramData } from '../../components/Diagram.astro';

// Discovery personalisation, 2025. Facts: source of truth §4 (Mar–Oct 2025), §5 CS5.
export const personalisation: DiagramData = {
  wide: { w: 920, h: 330 },
  tall: { w: 360, h: 520 },
  zones: [
    { label: 'Hybrid banners', wide: [150, 8, 776, 190], tall: [0, 92, 360, 300] },
    { label: 'Subscription-aware reranking', wide: [150, 214, 776, 112], tall: [0, 404, 360, 112] },
  ],
  nodes: [
    { id: 'ev', label: 'User activity', sub: 'events', wide: [0, 70], tall: [105, 10], size: { wide: [120, 70], tall: [150, 56] } },
    { id: 'ar', label: 'Association rules', sub: 'Apriori', step: 1, wide: [170, 44], tall: [10, 124], size: { wide: [160, 52], tall: [160, 52] } },
    { id: 'ml', label: 'NeuralFlix', sub: 'ML model', step: 2, wide: [170, 120], tall: [190, 124], size: { wide: [160, 52], tall: [160, 52] } },
    { id: 'qf', label: 'Quality filters', sub: 'IMDb / TMDB ratings', step: 3, wide: [370, 70], tall: [105, 210], size: { wide: [160, 70], tall: [150, 52] } },
    { id: 'co', label: '7 new collections', kind: 'store', wide: [560, 70], tall: [105, 292], size: { wide: [150, 70], tall: [150, 44] } },
    { id: 'ab', label: 'A/B test', sub: '3 variants · skip logic', kind: 'core', step: 4, wide: [740, 70], tall: [105, 344], size: { wide: [176, 70], tall: [150, 40] } },
    { id: 'seg', label: 'User segment', sub: 'real-time', step: 5, wide: [370, 244], tall: [10, 434], size: { wide: [160, 56], tall: [160, 56] } },
    { id: 'rr', label: 'Reranked content', sub: 'free vs paid users', kind: 'core', step: 6, wide: [560, 244], tall: [190, 434], size: { wide: [180, 56], tall: [160, 56] } },
  ],
  edges: [
    { from: 'ev', to: 'ar', bend: { wide: 'hv' } },
    { from: 'ev', to: 'ml' },
    { from: 'ar', to: 'qf' },
    { from: 'ml', to: 'qf' },
    { from: 'qf', to: 'co' },
    { from: 'co', to: 'ab' },
    { from: 'seg', to: 'rr' },
  ],
};
