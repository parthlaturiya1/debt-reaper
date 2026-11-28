// Screen wording for engine verdict text. The engine's own strings stay unchanged (its tests pin them);
// this only hedges the verdict ("Appears") and removes the double dash from user text.
export const hedgeVerdict = (s: string): string =>
  s
    .replace(/^Time-barred:/, 'Appears time-barred:')
    .replace(/ -- this app/, '. This app')
    .replace(/ -- /g, ', ');
