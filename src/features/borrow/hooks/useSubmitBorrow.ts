import {
  useEffect,
  useRef,
  useState,
} from "react";

import type {
  BorrowRequest,
  BorrowSlip,
  SubmitState,
} from "@/types/borrow";

import { submitBorrow } from "../services/borrowService";
import { validateBorrow } from "../utils/borrowUtils";

export function useSubmitBorrow() {
  const [state, setState] =
    useState<SubmitState>({ status: "idle" });

  const locked = useRef(false);
  const active = useRef(true);

  useEffect(() => {
    active.current = true;

    return () => {
      active.current = false;
    };
  }, []);

  async function submit(
    request: BorrowRequest
  ): Promise<BorrowSlip | null> {
    if (locked.current) {
      return null;
    }

    const error = validateBorrow(request);

    if (error !== null) {
      setState({
        status: "error",
        message: error,
      });

      return null;
    }

    locked.current = true;
    setState({ status: "submitting" });

    try {
      const slip = await submitBorrow(request);

      if (!active.current) {
        return null;
      }

      setState({
        status: "success",
        slip,
      });

      return slip;
    } catch (e: unknown) {
      if (active.current) {
        setState({
          status: "error",
          message:
            e instanceof Error
              ? e.message
              : "Không gửi được phiếu.",
        });
      }

      return null;
    } finally {
      locked.current = false;
    }
  }

  return {
    state,
    submit,
    isSubmitting: state.status === "submitting",
    error:
      state.status === "error"
        ? state.message
        : null,
  };
}
