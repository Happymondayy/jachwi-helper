export type Category = "집 구하기" | "계약" | "이사 준비" | "입주 후";

export const CATEGORIES: Category[] = ["집 구하기", "계약", "이사 준비", "입주 후"];

export type ChecklistItem = {
  id: number;
  title: string;
  category: Category;
  is_done: boolean;
  created_at: string;
};
