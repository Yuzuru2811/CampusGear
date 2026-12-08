import { useEffect, useState } from "react";

export const BORROW_STATUSES = [
  "Chờ duyệt",
  "Đã duyệt",
  "Sẵn sàng nhận máy",
] as const;

export function useBorrowStatus() {
  const [step, setStep] = useState(0);

  const lastStep = BORROW_STATUSES.length - 1;
  const isCompleted = step === lastStep;

  useEffect(() => {
    if (isCompleted) {
      return;
    }

    const timer = setInterval(() => {
      setStep((previous) =>
        Math.min(previous + 1, lastStep)
      );
    }, 5000);

    return () => {
      clearInterval(timer);
    };
  }, [isCompleted, lastStep]);

  return {
    step,
    status: BORROW_STATUSES[step],
    isCompleted,
  };
}
