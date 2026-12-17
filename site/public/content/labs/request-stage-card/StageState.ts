export interface StageMapping {
  open: number | null;
  inProgress: number | null;
  resolved: number | null;
}

export type StageState =
  | "open" | "inProgress" | "resolved"
  | "missing" | "setup" | "unsupported" | "unavailable";

function isChoiceInteger(value: number | null): value is number {
  return typeof value === "number" && Number.isInteger(value) &&
    value >= -2147483648 && value <= 2147483647;
}

export function classifyStage(value: number | null, mapping: StageMapping): StageState {
  const codes = [mapping.open, mapping.inProgress, mapping.resolved];
  if (!codes.every(isChoiceInteger) || new Set(codes).size !== 3) return "setup";
  if (value === null) return "missing";
  if (!isChoiceInteger(value)) return "unsupported";
  if (value === mapping.open) return "open";
  if (value === mapping.inProgress) return "inProgress";
  if (value === mapping.resolved) return "resolved";
  return "unsupported";
}
