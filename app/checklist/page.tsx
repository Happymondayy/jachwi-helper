"use client";

import { useEffect, useState } from "react";

import { getChecklist } from "@/lib/api";
import type { ChecklistItem } from "@/lib/types";

export default function ChecklistPage() {
  const [items, setItems] = useState<ChecklistItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getChecklist()
      .then((data) => setItems(data))
      .catch(() => setError("목록을 불러오지 못했어요. 서버가 켜져 있는지 확인해 주세요."))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <main className="mx-auto w-full max-w-xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold">첫 자취 체크리스트</h1>

      {isLoading && <p className="text-gray-500">불러오는 중...</p>}

      {error && <p className="rounded-lg bg-red-50 p-4 text-red-600">{error}</p>}

      {!isLoading && !error && items.length === 0 && (
        <p className="text-gray-500">아직 할 일이 없어요.</p>
      )}

      {items.length > 0 && (
        <ul className="flex flex-col gap-2">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between rounded-lg bg-white p-4 text-gray-900 shadow-sm"
            >
              <span className={item.is_done ? "text-gray-400 line-through" : ""}>
                {item.title}
              </span>
              <span className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-600">
                {item.category}
              </span>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
