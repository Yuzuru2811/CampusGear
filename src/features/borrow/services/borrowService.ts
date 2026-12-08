import type {
  BorrowRequest,
  BorrowSlip,
} from "@/types/borrow";

import {
  calculateSummary,
  validateBorrow,
} from "../utils/borrowUtils";

const SIMULATE_ERROR = false;
let failNext = SIMULATE_ERROR;

export async function submitBorrow(
  request: BorrowRequest
): Promise<BorrowSlip> {
  await new Promise((resolve) =>
    setTimeout(resolve, 1500)
  );

  const error = validateBorrow(request);

  if (error !== null) {
    throw new Error(error);
  }

  if (failNext) {
    failNext = false;

    throw new Error(
      "Gửi phiếu thất bại. Vui lòng thử lại."
    );
  }

  return {
    ...request,
    code: "CG-" + Date.now().toString(36).toUpperCase(),
    summary: calculateSummary(request),
  };
}
