import { useMemo, useState } from "react";
import { useRouter } from "expo-router";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useBorrow } from "@/features/borrow/BorrowContext";
import { theme } from "@/constants/theme";
import { formatMoney } from "@/utils/formatMoney";

import {
  CATEGORIES,
  type CategoryFilter,
} from "@/constants/categories";

import { SearchBar } from "@/components/SearchBar";
import { EmptyState } from "@/components/EmptyState";
import { ChipGroup } from "@/components/ChipGroup";
import { normalizeText } from "@/utils/normalizeText";

import { EquipmentCard } from "./components/EquipmentCard";
import { Banner } from "./components/Banner";
import { useEquipment } from "./hooks/useEquipment";

export function CatalogScreen() {
  const router = useRouter();

  const {
    data: equipments,
    loading,
    error,
    retry,
  } = useEquipment();

  const {
    items,
    totalQuantity,
    totalDeposit,
    quantityOf,
    selectEquipment,
    addError,
    add,
  } = useBorrow();

  const [keyword, setKeyword] = useState("");

  const [category, setCategory] =
    useState<CategoryFilter>("all");

  const [availableOnly, setAvailableOnly] =
    useState(false);

  const visibleEquipments = useMemo(() => {
    const query = normalizeText(keyword);

    return equipments.filter((equipment) => {
      const matchesKeyword = normalizeText(
        equipment.name
      ).includes(query);

      const matchesCategory =
        category === "all" ||
        equipment.category === category;

      const matchesStock =
        !availableOnly || equipment.stock > 0;

      return (
        matchesKeyword &&
        matchesCategory &&
        matchesStock
      );
    });
  }, [equipments, keyword, category, availableOnly]);

  // Loading state
  if (loading) {
    return (
      <View style={styles.centerState}>
        <ActivityIndicator
          size="large"
          color={theme.colors.primary}
        />

        <Text style={styles.loadingText}>
          Đang tải thiết bị...
        </Text>
      </View>
    );
  }

  // Error state
  if (error !== null) {
    return (
      <View style={styles.centerState}>
        <EmptyState
          title="Không thể tải thiết bị"
          message={error}
        />

        <Pressable
          style={styles.retryButton}
          onPress={retry}
        >
          <Text style={styles.retryLabel}>
            Thử lại
          </Text>
        </Pressable>
      </View>
    );
  }

  // Catalog screen
  return (
    <View style={styles.screen}>
      <FlatList
        data={visibleEquipments}
        extraData={items}
        keyExtractor={(equipment) => equipment.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <EquipmentCard
              equipment={item}
              quantity={quantityOf(item.id)}
              addError={addError(item)}
              onAdd={() => add(item)}
              onPress={() => {
                selectEquipment(item);
                router.push("/equipment");
              }}
            />
          </View>
        )}
        ListHeaderComponent={
          <View style={styles.header}>
            <Banner
              title="Mượn thiết bị dễ dàng"
              subtitle="Học tập và sáng tạo"
            />

            <SearchBar
              value={keyword}
              onChangeText={setKeyword}
            />

            <ChipGroup
              options={CATEGORIES}
              selected={category}
              onSelect={setCategory}
            />

            <View style={styles.filterRow}>
              <Pressable
                onPress={() =>
                  setAvailableOnly(
                    (previous) => !previous
                  )
                }
                style={[
                  styles.stockFilter,
                  availableOnly &&
                    styles.stockFilterActive,
                ]}
              >
                <Text
                  style={[
                    styles.stockLabel,
                    availableOnly &&
                      styles.stockLabelActive,
                  ]}
                >
                  {availableOnly
                    ? "✓ Còn máy"
                    : "Còn máy"}
                </Text>
              </Pressable>

              <Text style={styles.resultCount}>
                {visibleEquipments.length} thiết bị
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            title="Không tìm thấy thiết bị"
            message="Hãy thử từ khóa hoặc bộ lọc khác."
          />
        }
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      />

      {totalQuantity > 0 && (
        <Pressable
          style={styles.borrowBar}
          onPress={() => router.push("/slip")}
        >
          <View style={styles.totalBadge}>
            <Text style={styles.totalBadgeText}>
              {totalQuantity}
            </Text>
          </View>

          <Text style={styles.borrowLabel}>
            Phiếu mượn
          </Text>

          <Text style={styles.borrowTotal}>
            {formatMoney(totalDeposit)}
          </Text>

          <Text style={styles.borrowTotal}>
            ›
          </Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  centerState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.colors.background,
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
  },

  loadingText: {
    fontSize: 15,
    color: theme.colors.muted,
    fontWeight: "600",
  },

  retryButton: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.xl,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.radius.md,
  },

  retryLabel: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },

  borrowBar: {
    position: "absolute",
    bottom: 16,
    left: 16,
    right: 16,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.md,
    padding: theme.spacing.lg,
    gap: theme.spacing.sm,
    elevation: 5,
  },

  totalBadge: {
    backgroundColor: theme.colors.surface,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },

  totalBadgeText: {
    color: theme.colors.primary,
    fontWeight: "700",
  },

  borrowLabel: {
    color: "#FFFFFF",
    fontWeight: "700",
    flex: 1,
  },

  borrowTotal: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 16,
  },

  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  header: {
    gap: theme.spacing.md,
  },

  list: {
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
    paddingBottom: 120,
  },

  row: {
    justifyContent: "space-between",
  },

  item: {
    width: "48%",
  },

  filterRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  stockFilter: {
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.pill,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },

  stockFilterActive: {
    backgroundColor: theme.colors.primarySoft,
    borderColor: theme.colors.primary,
  },

  stockLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: theme.colors.muted,
  },

  stockLabelActive: {
    color: theme.colors.primary,
  },

  resultCount: {
    fontSize: 13,
    color: theme.colors.muted,
  },
});