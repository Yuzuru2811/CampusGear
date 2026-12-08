import type { Equipment } from "@/types/equipment";
import { EQUIPMENTS } from "../data/equipment";

export function fetchEquipment(
  simulateError = false
): Promise<Equipment[]> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (simulateError) {
        reject(new Error("Không thể tải danh sách thiết bị."));
        return;
      }

      resolve([...EQUIPMENTS]);
    }, 1200);
  });
}