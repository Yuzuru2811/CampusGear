import { Redirect, useRouter } from "expo-router";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { theme } from "@/constants/theme";
import { AppButton } from "@/components/AppButton";
import { formatMoney } from "@/utils/formatMoney";
import { useBorrow } from "@/features/borrow/BorrowContext";

export function EquipmentScreen() {
  const router = useRouter();
  const borrow = useBorrow();
  const equipment = borrow.selectedEquipment;

  if (equipment === null) {
    return <Redirect href="/" />;
  }

  const error = borrow.addError(equipment);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
    >
      <Image
        source={equipment.image}
        style={styles.image}
        resizeMode="contain"
      />

      <View style={styles.card}>
        <Text style={styles.title}>
          {equipment.name}
        </Text>

        <Text style={styles.price}>
          Cọc {formatMoney(equipment.deposit)}/chiếc
        </Text>

        <Text style={{
          color: equipment.stock > 0
            ? theme.colors.success
            : theme.colors.danger,
        }}>
          {equipment.stock > 0
            ? `Còn ${equipment.stock} máy`
            : "Hết máy"}
        </Text>

        <Text style={styles.heading}>Mô tả</Text>

        <Text style={styles.description}>
          {equipment.description}
        </Text>
      </View>

      {!!equipment.accessories?.length && (
        <View style={styles.card}>
          <Text style={styles.heading}>
            Phụ kiện đi kèm
          </Text>

          {equipment.accessories.map((accessory, i) => (
            <Text key={i} style={styles.description}>
              ✓ {accessory}
            </Text>
          ))}
        </View>
      )}

      <View style={styles.card}>
        <Text style={styles.heading}>
          Phiếu mượn
        </Text>

        <Text style={styles.description}>
          Đã chọn: {borrow.quantityOf(equipment.id)} chiếc
        </Text>

        {error !== null && (
          <Text style={styles.error}>{error}</Text>
        )}

        <AppButton
          title="+ Thêm vào phiếu"
          disabled={error !== null}
          onPress={() => borrow.add(equipment)}
        />

        <AppButton
          title={`Xem phiếu mượn (${borrow.totalQuantity})`}
          variant="outline"
          disabled={borrow.totalQuantity === 0}
          onPress={() => router.push("/slip")}
        />
      </View>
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
  image: {
    width: "100%",
    height: 280,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
  },
  card: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.lg,
    borderRadius: theme.radius.md,
    gap: theme.spacing.md,
  },
  title: {
    fontSize: 25,
    fontWeight: "700",
    color: theme.colors.text,
  },
  heading: {
    fontSize: 18,
    fontWeight: "700",
    color: theme.colors.text,
  },
  price: {
    fontSize: 18,
    fontWeight: "700",
    color: theme.colors.primary,
  },
  description: {
    fontSize: 15,
    lineHeight: 23,
    color: theme.colors.muted,
  },
  error: {
    color: theme.colors.danger,
    fontSize: 14,
  },
});
