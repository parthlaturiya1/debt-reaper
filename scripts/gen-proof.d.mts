export function readProof(root?: string): { facts: string[]; sources: Record<string, string> };
export function readProofJson(root?: string): { unitTests: number; browserTests: number; foreignRequests: number; fpsWholeTour: { desktop: number | null; phone: number | null }; lighthouse: { performance: number | null } | null };
