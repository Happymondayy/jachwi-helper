"use client";

import { useEffect, useState, type FormEvent } from "react";

import {
  createChecklistItem,
  deleteChecklistItem,
  getChecklist,
  updateChecklistItem,
} from "@/lib/api";
import { CATEGORIES, type Category, type ChecklistItem } from "@/lib/types";

export default function ChecklistPage() {
  const [items, setItems] = useState<ChecklistItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 추가 폼 입력값
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<Category>("집 구하기");
  const [isSubmitting, setIsSubmitting] = useState(false);
  // 버튼 동작(추가/체크/삭제) 실패 메시지
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    getChecklist()
      .then((data) => setItems(data))
      .catch(() => setError("목록을 불러오지 못했어요. 서버가 켜져 있는지 확인해 주세요."))
      .finally(() => setIsLoading(false));
  }, []);

  async function handleAdd(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    setIsSubmitting(true);
    setActionError(null);
    try {
      const newItem = await createChecklistItem(trimmed, category);
      setItems((prev) => [...prev, newItem]);
      setTitle("");
    } catch {
      setActionError("추가하지 못했어요. 잠시 후 다시 시도해 주세요.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleToggle(item: ChecklistItem) {
    setActionError(null);
    try {
      const updated = await updateChecklistItem(item.id, !item.is_done);
      setItems((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
    } catch {
      setActionError("체크 상태를 바꾸지 못했어요.");
    }
  }

  async function handleDelete(id: number) {
    setActionError(null);
    try {
      await deleteChecklistItem(id);
      setItems((prev) => prev.filter((i) => i.id !== id));
    } catch {
      setActionError("삭제하지 못했어요.");
    }
  }

  const doneCount = items.filter((i) => i.is_done).length;

  return (
    <main className="mx-auto w-full max-w-xl px-4 py-8">
      <h1 className="mb-1 text-2xl font-bold">첫 자취 체크리스트</h1>
      {items.length > 0 && (
        <p className="mb-6 text-sm text-gray-500">
          {items.length}개 중 {doneCount}개 완료
        </p>
      )}

      <form onSubmit={handleAdd} className="mb-6 flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="할 일을 입력하세요 (예: 전입신고)"
          maxLength={100}
          className="flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900"
        />
        <div className="flex gap-2">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
            className="flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <button
            type="submit"
            disabled={isSubmitting || !title.trim()}
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white disabled:bg-gray-300"
          >
            {isSubmitting ? "추가 중..." : "추가"}
          </button>
        </div>
      </form>

      {actionError && (
        <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">{actionError}</p>
      )}

      {isLoading && <p className="text-gray-500">불러오는 중...</p>}

      {error && <p className="rounded-lg bg-red-50 p-4 text-red-600">{error}</p>}

      {!isLoading && !error && items.length === 0 && (
        <p className="text-gray-500">아직 할 일이 없어요. 위에서 추가해 보세요.</p>
      )}

      {items.length > 0 && (
        <ul className="flex flex-col gap-2">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-3 rounded-lg bg-white p-4 text-gray-900 shadow-sm"
            >
              <input
                type="checkbox"
                checked={item.is_done}
                onChange={() => handleToggle(item)}
                className="h-5 w-5 shrink-0"
                aria-label={`${item.title} 완료 표시`}
              />
              <span
                className={`flex-1 break-words ${item.is_done ? "text-gray-400 line-through" : ""}`}
              >
                {item.title}
              </span>
              <span className="shrink-0 rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-600">
                {item.category}
              </span>
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                className="shrink-0 text-sm text-gray-400 hover:text-red-600"
                aria-label={`${item.title} 삭제`}
              >
                삭제
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
