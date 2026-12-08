import type { Equipment } from "@/types/equipment";
import type {
  BorrowItem,
  BorrowRequest,
  BorrowSummary,
} from "@/types/borrow";

export const MAX_PER_TYPE = 2;
export const MAX_TOTAL = 4;

export function getQuantity(
  items: BorrowItem[],
  equipmentId: string
): number {
  return items.find(
    (item) => item.equipment.id === equipmentId
  )?.quantity ?? 0;
}

export function getTotalQuantity(
  items: BorrowItem[]
): number {
  return items.reduce(
    (total, item) => total + item.quantity,
    0
  );
}

export function getTotalDeposit(
  items: BorrowItem[]
): number {
  return items.reduce(
    (total, item) =>
      total + item.equipment.deposit * item.quantity,
    0
  );
}

export function getAddError(
  items: BorrowItem[],
  equipment: Equipment
): string | null {
  const quantity = getQuantity(items, equipment.id);

  if (equipment.stock <= 0) {
    return "Thiết bị đã hết máy.";
  }

  if (quantity >= equipment.stock) {
    return "Đã đạt số máy hiện có.";
  }

  if (quantity >= MAX_PER_TYPE) {
    return "Mỗi loại tối đa 2 chiếc.";
  }

  if (getTotalQuantity(items) >= MAX_TOTAL) {
    return "Mỗi phiếu tối đa 4 chiếc.";
  }

  return null;
}

export function addUnit(
  items: BorrowItem[],
  equipment: Equipment
): BorrowItem[] {
  if (getAddError(items, equipment) !== null) {
    return items;
  }

  const exists = items.some(
    (item) => item.equipment.id === equipment.id
  );

  if (exists) {
    return items.map((item) =>
      item.equipment.id === equipment.id
        ? {
            ...item,
            quantity: item.quantity + 1,
          }
        : item
    );
  }

  return [
    ...items,
    {
      equipment,
      quantity: 1,
    },
  ];
}

export function removeUnit(
  items: BorrowItem[],
  equipmentId: string
): BorrowItem[] {
  return items
    .map((item) =>
      item.equipment.id === equipmentId
        ? {
            ...item,
            quantity: item.quantity - 1,
          }
        : item
    )
    .filter((item) => item.quantity > 0);
}


export function calculateSummary(
  request: BorrowRequest
): BorrowSummary {
  const totalQuantity = getTotalQuantity(request.items);
  const totalDeposit = getTotalDeposit(request.items);

  const serviceFee =
    request.purpose === "course"
      ? 0
      : totalQuantity * request.days * 5000;

  return {
    totalQuantity,
    totalDeposit,
    serviceFee,
    total: totalDeposit + serviceFee,
  };
}

export function validateBorrow(
  request: BorrowRequest
): string | null {
  const { items, days, purpose, detail } = request;

  if (items.length === 0) {
    return "Phiếu mượn đang trống.";
  }

  if (getTotalQuantity(items) > MAX_TOTAL) {
    return "Mỗi phiếu tối đa 4 chiếc.";
  }

  for (const item of items) {
    if (
      !Number.isInteger(item.quantity) ||
      item.quantity < 1 ||
      item.quantity > MAX_PER_TYPE ||
      item.quantity > item.equipment.stock
    ) {
      return "Số lượng thiết bị không hợp lệ.";
    }
  }

  if (
    !Number.isInteger(days) ||
    days < 1 ||
    days > 7
  ) {
    return "Số ngày mượn phải từ 1 đến 7.";
  }

  if (
    purpose === "event" &&
    (detail?.trim().length ?? 0) < 10
  ) {
    return "Mô tả sự kiện phải có ít nhất 10 ký tự.";
  }

  return null;
}
