import { useRouter } from "expo-router";

import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { theme } from "@/constants/theme";
import { AppButton } from "@/components/AppButton";
import { EmptyState } from "@/components/EmptyState";
import { ChipGroup } from "@/components/ChipGroup";
import { QuantityStepper } from "@/components/QuantityStepper";
import { formatMoney } from "@/utils/formatMoney";
import type { Purpose } from "@/types/borrow";

import { useBorrow } from "./BorrowContext";
import { useSubmitBorrow } from "./hooks/useSubmitBorrow";
import { SummaryRow } from "./components/SummaryRow";

const PURPOSES: {
  value: Purpose;
  label: string;
}[] = [
  { value: "course", label: "Môn học" },
  { value: "project", label: "Đồ án" },
  { value: "event", label: "Sự kiện" },
];

export function SlipScreen() {
  const router = useRouter();
  const borrow = useBorrow();

  const {
    submit,
    isSubmitting,
    error: submitError,
  } = useSubmitBorrow();

  async function handleSubmit() {
    const slip = await submit({
      items: borrow.items,
      days: borrow.days,
      purpose: borrow.purpose,
      detail:
        borrow.purpose === "event"
          ? borrow.detail.trim()
          : undefined,
    });

    if (slip === null) {
      return;
    }

    borrow.setCompletedSlip(slip);
    borrow.clear();

    router.replace("/result");
  }

  if (borrow.items.length === 0) {
    return (
      <View style={styles.center}>
        <EmptyState
          title="Phiếu mượn đang trống"
          message="Hãy chọn thiết bị bạn muốn mượn."
          actionLabel="Xem thiết bị"
          onAction={() => router.replace("/")}
        />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.heading}>
        Thiết bị đã chọn ({borrow.totalQuantity}/4)
      </Text>

      {borrow.items.map(({ equipment, quantity }) => {
        const error = borrow.addError(equipment);

        return (
          <View
            key={equipment.id}
            style={styles.card}
          >
            <View style={styles.itemRow}>
              <Image
                source={equipment.image}
                style={styles.image}
                resizeMode="cover"
              />

              <View style={styles.itemInfo}>
                <Text style={styles.name}>
                  {equipment.name}
                </Text>

                <Text style={styles.price}>
                  {formatMoney(equipment.deposit)}
                  /chiếc
                </Text>

                <QuantityStepper
                  value={quantity}
                  onIncrease={() =>
                    borrow.add(equipment)
                  }
                  onDecrease={() =>
                    borrow.remove(equipment.id)
                  }
                  canIncrease={!isSubmitting && error === null}
                  canDecrease={!isSubmitting}
                />
              </View>
            </View>

            {error !== null && (
              <Text style={styles.error}>
                {error}
              </Text>
            )}

            <SummaryRow
              label="Tiền cọc"
              value={equipment.deposit * quantity}
            />
          </View>
        );
      })}

      <View style={styles.card}>
        <Text style={styles.heading}>
          Thông tin mượn
        </Text>

        <View style={styles.row}>
          <Text style={styles.label}>
            Số ngày mượn
          </Text>

          <QuantityStepper
            value={borrow.days}
            onIncrease={() =>
              borrow.setDays(borrow.days + 1)
            }
            onDecrease={() =>
              borrow.setDays(borrow.days - 1)
            }
            canIncrease={!isSubmitting && borrow.days < 7}
            canDecrease={!isSubmitting && borrow.days > 1}
          />
        </View>

        <Text style={styles.hint}>
          Thời gian mượn từ 1 đến 7 ngày.
        </Text>

        <Text style={styles.label}>
          Mục đích mượn
        </Text>

        <ChipGroup
          options={PURPOSES}
          selected={borrow.purpose}
          disabled={isSubmitting}
          onSelect={borrow.setPurpose}
        />

        {borrow.purpose === "event" && (
          <View style={styles.field}>
            <Text style={styles.label}>
              Mô tả sự kiện
            </Text>

            <TextInput
              value={borrow.detail}
              editable={!isSubmitting}
              onChangeText={borrow.setDetail}
              placeholder="Nhập mô tả sự kiện..."
              placeholderTextColor={theme.colors.muted}
              multiline
              style={styles.input}
            />

            <Text
              style={[
                styles.hint,
                borrow.detail.trim().length < 10
                  && styles.error,
              ]}
            >
              {borrow.detail.trim().length}/10 ký tự tối thiểu
            </Text>
          </View>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>
          Chi phí mượn
        </Text>

        <SummaryRow
          label="Tiền cọc"
          value={borrow.totalDeposit}
        />

        <SummaryRow
          label="Phí dịch vụ"
          value={borrow.serviceFee}
        />

        <Text style={styles.hint}>
          {borrow.purpose === "course"
            ? "Miễn phí dịch vụ đối với môn học."
            : "5.000đ/chiếc/ngày"}
        </Text>

        <View style={styles.divider} />

        <SummaryRow
          label="Tổng cộng"
          value={borrow.total}
          strong
        />
      </View>

      {submitError !== null && (
        <Text style={styles.error}>
          {submitError}
        </Text>
      )}

      <AppButton
        title={
          isSubmitting
            ? "Đang gửi phiếu..."
            : "Gửi phiếu mượn"
        }
        disabled={isSubmitting}
        onPress={handleSubmit}
      />

      <AppButton
        disabled={isSubmitting}
        title="Chọn thêm thiết bị"
        variant="outline"
        onPress={() => router.back()}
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

  center: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: theme.colors.background,
  },

  heading: {
    fontSize: 18,
    fontWeight: "700",
    color: theme.colors.text,
  },

  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
  },

  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.md,
  },

  image: {
    width: 92,
    height: 92,
    borderRadius: theme.radius.sm,
  },

  itemInfo: {
    flex: 1,
    gap: theme.spacing.sm,
  },

  name: {
    fontSize: 16,
    fontWeight: "700",
    color: theme.colors.text,
  },

  price: {
    fontSize: 14,
    color: theme.colors.primary,
    fontWeight: "600",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  label: {
    fontSize: 15,
    fontWeight: "600",
    color: theme.colors.text,
  },

  hint: {
    fontSize: 13,
    color: theme.colors.muted,
  },

  error: {
    fontSize: 13,
    color: theme.colors.danger,
  },

  field: {
    gap: theme.spacing.sm,
  },

  input: {
    minHeight: 90,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.sm,
    color: theme.colors.text,
    textAlignVertical: "top",
  },

  divider: {
    height: 1,
    backgroundColor: theme.colors.border,
  },
});
