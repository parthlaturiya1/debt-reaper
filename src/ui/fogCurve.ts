// Fog wall curve: fog opacity from strength. 1 - (1 - strength)^2: +10 d past the limit (strength 0.67) reads 0.89, 2891 d (1.00) is solid.
export const fogWall = (strength: number): number => (strength <= 0 ? 0 : 1 - (1 - strength) ** 2);
/** Cross the boundary lands this many days past the limitation date. Shared by Debt Fog and the Judge tour captions. */
export const CROSS_PAST_DAYS = 10;
