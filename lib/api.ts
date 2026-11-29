import type { Category, ChecklistItem } from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export async function getChecklist(): Promise<ChecklistItem[]> {
  const res = await fetch(`${API_URL}/checklist`);
  if (!res.ok) {
    throw new Error(`목록을 불러오지 못했어요 (${res.status})`);
  }
  return res.json();
}

export async function createChecklistItem(
  title: string,
  category: Category,
): Promise<ChecklistItem> {
  const res = await fetch(`${API_URL}/checklist`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, category }),
  });
  if (!res.ok) {
    throw new Error(`추가하지 못했어요 (${res.status})`);
  }
  return res.json();
}

export async function updateChecklistItem(
  id: number,
  isDone: boolean,
): Promise<ChecklistItem> {
  const res = await fetch(`${API_URL}/checklist/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ is_done: isDone }),
  });
  if (!res.ok) {
    throw new Error(`상태를 바꾸지 못했어요 (${res.status})`);
  }
  return res.json();
}

export async function deleteChecklistItem(id: number): Promise<void> {
  const res = await fetch(`${API_URL}/checklist/${id}`, { method: "DELETE" });
  if (!res.ok) {
    throw new Error(`삭제하지 못했어요 (${res.status})`);
  }
}
