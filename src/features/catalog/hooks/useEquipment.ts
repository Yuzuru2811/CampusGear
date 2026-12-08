import { useEffect, useState } from "react";
import type { Equipment } from "@/types/equipment";
import { fetchEquipment } from "../services/equipmentService";

const SIMULATE_ERROR = false;

export function useEquipment() {
  const [data, setData] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;

    setLoading(true);
    setError(null);

    async function load() {
      try {
        const result = await fetchEquipment(
          SIMULATE_ERROR && attempt === 0
        );

        if (active) {
          setData(result);
        }
      } catch (error: unknown) {
        if (active) {
          setError(
            error instanceof Error
              ? error.message
              : "Đã xảy ra lỗi khi tải thiết bị."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void load();

    return () => {
      active = false;
    };
  }, [attempt]);

  function retry() {
    setAttempt((previous) => previous + 1);
  }

  return {
    data,
    loading,
    error,
    retry,
  };
}
