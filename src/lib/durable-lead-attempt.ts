// Memory only: never persist entered details or the retry key in browser storage.
export type LeadAttemptState = { key?: string; shape: string } | null;
export function chooseLeadAttempt(prior: LeadAttemptState, body: Record<string, unknown>, create = () => globalThis.crypto?.randomUUID?.()) {
  const shape = JSON.stringify(Object.entries(body).filter(([k]) => k !== "formStartedAt").sort(([a],[b]) => a.localeCompare(b)));
  return prior?.shape === shape ? prior : { key: create(), shape };
}
