// The fixed case-study template (project brief). Every case study uses these sections, in this order.
export const caseSections = [
  { id: 'context', title: 'Context and problem' },
  { id: 'constraints', title: 'Constraints' },
  { id: 'role', title: 'My role and scope' },
  { id: 'architecture', title: 'Architecture' },
  { id: 'decisions', title: 'Key decisions' },
  { id: 'failure', title: 'Failure modes and resilience' },
  { id: 'outcomes', title: 'Outcomes' },
  { id: 'lessons', title: "What I'd do differently" },
] as const;
