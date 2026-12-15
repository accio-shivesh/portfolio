import type { DiagramData } from '../../components/Diagram.astro';

// Wynk core: AWS to GCP, and the switch to GCP Media CDN. Facts: source of truth §4 (2023–24), §5 CS4.
export const gcpMigration: DiagramData = {
  wide: { w: 900, h: 384 },
  tall: { w: 360, h: 448 },
  zones: [
    { label: 'Before · AWS', wide: [0, 8, 300, 372], tall: [0, 8, 168, 436] },
    { label: 'After · GCP', wide: [380, 8, 520, 372], tall: [184, 8, 176, 436] },
  ],
  nodes: [
    { id: 'aws', label: 'Wynk core services', sub: 'EC2, then EKS', step: 1, wide: [20, 40], tall: [10, 36], size: { wide: [260, 146], tall: [148, 80] } },
    { id: 'sh', label: 'Redis shards', kind: 'store', wide: [20, 220], tall: [10, 160], size: { wide: [260, 56], tall: [148, 52] } },
    { id: 'prev', label: 'Previous CDN', wide: [20, 310], tall: [10, 250], size: { wide: [260, 56], tall: [148, 52] } },
    { id: 'gke', label: 'Core services on GKE', sub: 'consolidated · decoupled', kind: 'core', step: 2, wide: [420, 40], tall: [196, 36], size: { wide: [200, 146], tall: [154, 80] } },
    { id: 'sm', label: 'Secret Manager', sub: '+ Kubernetes Secrets', kind: 'store', step: 4, wide: [680, 40], tall: [196, 340], size: { wide: [200, 56], tall: [154, 44] } },
    { id: 'gcs', label: 'Logs', sub: 'shipped to GCS', kind: 'store', step: 5, wide: [680, 130], tall: [196, 392], size: { wide: [200, 56], tall: [154, 44] } },
    { id: 'rc', label: 'Redis Cluster', kind: 'store', step: 3, wide: [420, 220], tall: [196, 160], size: { wide: [200, 56], tall: [154, 52] } },
    { id: 'mcdn', label: 'GCP Media CDN', sub: 'released as an experiment', step: 6, wide: [420, 310], tall: [196, 250], size: { wide: [200, 56], tall: [154, 52] } },
    { id: 'cl', label: 'Clients', sub: 'no new release', wide: [680, 310], size: { wide: [200, 56] } },
  ],
  edges: [
    { from: 'aws', to: 'gke', label: 'per-service cutover', labelIn: 'wide' },
    { from: 'gke', to: 'sm' },
    { from: 'gke', to: 'gcs' },
    { from: 'sh', to: 'rc', label: 'migrate', labelIn: 'wide' },
    { from: 'cl', to: 'mcdn' },
    { from: 'mcdn', to: 'prev', fail: true, label: 'rollback path', labelIn: 'wide' },
  ],
};
