import type { Equipment } from "@/types/equipment";


export type BorrowItem = {
  equipment: Equipment;
  quantity: number;
};

export type Purpose = "course" | "project" | "event";

export type BorrowSummary = {
  totalQuantity: number;
  totalDeposit: number;
  serviceFee: number;
  total: number;
};

export type BorrowRequest = {
  items: BorrowItem[];
  days: number;
  purpose: Purpose;
  detail?: string;
};

export type BorrowSlip = BorrowRequest & {
  code: string;
  summary: BorrowSummary;
};

export type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "error"; message: string }
  | { status: "success"; slip: BorrowSlip };
