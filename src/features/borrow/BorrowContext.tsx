import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

import type { Equipment } from "@/types/equipment";
import type { BorrowItem, Purpose, BorrowSlip } from "@/types/borrow";

import {
  addUnit,
  removeUnit,
  getQuantity,
  getAddError,
  calculateSummary,
} from "./utils/borrowUtils";

type BorrowContextValue = {
  selectedEquipment: Equipment | null;
  selectEquipment: (equipment: Equipment) => void;
  completedSlip: BorrowSlip | null;
  setCompletedSlip: (slip: BorrowSlip) => void;
  items: BorrowItem[];
  days: number;
  purpose: Purpose;
  detail: string;

  totalQuantity: number;
  totalDeposit: number;
  serviceFee: number;
  total: number;

  add: (equipment: Equipment) => void;
  remove: (equipmentId: string) => void;
  quantityOf: (equipmentId: string) => number;
  addError: (equipment: Equipment) => string | null;

  setDays: (days: number) => void;
  setPurpose: (purpose: Purpose) => void;
  setDetail: (detail: string) => void;

  clear: () => void;
};

const BorrowContext =
  createContext<BorrowContextValue | null>(null);

export function BorrowProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [items, setItems] =
    useState<BorrowItem[]>([]);

  const [selectedEquipment, selectEquipment] =
    useState<Equipment | null>(null);

  const [days, updateDays] = useState(1);

  const [purpose, setPurpose] =
    useState<Purpose>("course");

  const [detail, setDetail] = useState("");

  const [completedSlip, setCompletedSlip] =
    useState<BorrowSlip | null>(null);

  const {
    totalQuantity,
    totalDeposit,
    serviceFee,
    total,
  } = calculateSummary({
    items,
    days,
    purpose,
    detail,
  });

  function add(equipment: Equipment) {
    setItems((previous) =>
      addUnit(previous, equipment)
    );
  }

  function remove(equipmentId: string) {
    setItems((previous) =>
      removeUnit(previous, equipmentId)
    );
  }

  function quantityOf(equipmentId: string) {
    return getQuantity(items, equipmentId);
  }

  function addError(equipment: Equipment) {
    return getAddError(items, equipment);
  }

  function setDays(value: number) {
    updateDays(
      Math.max(1, Math.min(7, Math.trunc(value)))
    );
  }

  function clear() {
    setItems([]);
    updateDays(1);
    setPurpose("course");
    setDetail("");
  }

  return (
    <BorrowContext.Provider
      value={{
        selectedEquipment,
        selectEquipment,
        completedSlip,
        setCompletedSlip,
        items,
        days,
        purpose,
        detail,
        totalQuantity,
        totalDeposit,
        serviceFee,
        total,
        add,
        remove,
        quantityOf,
        addError,
        setDays,
        setPurpose,
        setDetail,
        clear,
      }}
    >
      {children}
    </BorrowContext.Provider>
  );
}

export function useBorrow() {
  const context = useContext(BorrowContext);

  if (context === null) {
    throw new Error(
      "useBorrow must be used inside BorrowProvider"
    );
  }

  return context;
}
