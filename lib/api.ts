import type { ChecklistItem } from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export async function getChecklist(): Promise<ChecklistItem[]> {
  const res = await fetch(`${API_URL}/checklist`);
  if (!res.ok) {
    throw new Error(`목록을 불러오지 못했어요 (${res.status})`);
  }
  return res.json();
}
