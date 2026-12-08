import { Redirect, useRouter } from "expo-router";

import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { theme } from "@/constants/theme";
import { AppButton } from "@/components/AppButton";
import { formatMoney } from "@/utils/formatMoney";

import type {
  BorrowSlip,
  Purpose,
} from "@/types/borrow";

import { useBorrow } from "./BorrowContext";
import { SummaryRow } from "./components/SummaryRow";
import { StatusTimeline } from "./components/StatusTimeline";

import {
  BORROW_STATUSES,
  useBorrowStatus,
} from "./hooks/useBorrowStatus";

const PURPOSE_LABELS: Record<Purpose, string> = {
  course: "Môn học",
  project: "Đồ án",
  event: "Sự kiện",
};

export function ResultScreen() {
  const { completedSlip } = useBorrow();

  if (completedSlip === null) {
    return <Redirect href="/" />;
  }

  return (
    <ResultContent
      key={completedSlip.code}
      slip={completedSlip}
    />
  );
}

function ResultContent({
  slip,
}: {
  slip: BorrowSlip;
}) {
  const router = useRouter();

  const {
    step,
    status,
    isCompleted,
  } = useBorrowStatus();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.successCard}>
        <View style={styles.successIcon}>
          <Text style={styles.check}>✓</Text>
        </View>

        <Text style={styles.title}>
          Gửi phiếu thành công!
        </Text>

        <Text style={styles.muted}>
          Mã phiếu mượn
        </Text>

        <Text style={styles.code}>
          {slip.code}
        </Text>

        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>
            {status}
          </Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>
          Thiết bị đã đăng ký
        </Text>

        {slip.items.map(({ equipment, quantity }) => (
          <View
            key={equipment.id}
            style={styles.itemRow}
          >
            <View style={styles.itemInfo}>
              <Text style={styles.label}>
                {equipment.name}
              </Text>

              <Text style={styles.muted}>
                Số lượng: {quantity}
              </Text>
            </View>

            <Text style={styles.price}>
              {formatMoney(
                equipment.deposit * quantity
              )}
            </Text>
          </View>
        ))}

        <View style={styles.divider} />

        <Text style={styles.label}>
          Tổng số thiết bị: {slip.summary.totalQuantity}
        </Text>

        <Text style={styles.label}>
          Số ngày mượn: {slip.days}
        </Text>

        <Text style={styles.label}>
          Mục đích: {PURPOSE_LABELS[slip.purpose]}
        </Text>

        {slip.detail && (
          <Text style={styles.label}>
            Mô tả: {slip.detail}
          </Text>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>
          Chi phí mượn
        </Text>

        <SummaryRow
          label="Tiền cọc"
          value={slip.summary.totalDeposit}
        />

        <SummaryRow
          label="Phí dịch vụ"
          value={slip.summary.serviceFee}
        />

        <View style={styles.divider} />

        <SummaryRow
          label="Tổng cộng"
          value={slip.summary.total}
          strong
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>
          Theo dõi phiếu mượn
        </Text>

        <StatusTimeline
          statuses={BORROW_STATUSES}
          currentStep={step}
        />

        {isCompleted && (
          <View style={styles.notice}>
            <Text style={styles.noticeTitle}>
              Thiết bị đã sẵn sàng!
            </Text>

            <Text style={styles.noticeText}>
              Vui lòng đến phòng thiết bị và cung cấp
              mã phiếu để nhận máy.
            </Text>
          </View>
        )}
      </View>

      <AppButton
        title="Về danh sách thiết bị"
        onPress={() => router.replace("/")}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  content: {
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
    paddingBottom: 40,
  },

  successCard: {
    alignItems: "center",
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    padding: theme.spacing.xl,
    gap: theme.spacing.md,
  },

  successIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: theme.colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },

  check: {
    fontSize: 40,
    fontWeight: "700",
    color: theme.colors.success,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    color: theme.colors.text,
  },

  code: {
    fontSize: 22,
    fontWeight: "700",
    color: theme.colors.primary,
  },

  statusBadge: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.primarySoft,
  },

  statusText: {
    fontSize: 14,
    fontWeight: "700",
    color: theme.colors.primary,
  },

  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
  },

  heading: {
    fontSize: 18,
    fontWeight: "700",
    color: theme.colors.text,
  },

  label: {
    fontSize: 15,
    color: theme.colors.text,
  },

  muted: {
    fontSize: 13,
    color: theme.colors.muted,
  },

  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.sm,
  },

  itemInfo: {
    flex: 1,
    gap: theme.spacing.xs,
  },

  price: {
    fontSize: 15,
    fontWeight: "600",
    color: theme.colors.primary,
  },

  divider: {
    height: 1,
    backgroundColor: theme.colors.border,
  },

  notice: {
    backgroundColor: theme.colors.primarySoft,
    padding: theme.spacing.md,
    borderRadius: theme.radius.sm,
    gap: theme.spacing.sm,
  },

  noticeTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: theme.colors.success,
  },

  noticeText: {
    fontSize: 14,
    lineHeight: 21,
    color: theme.colors.text,
  },
});