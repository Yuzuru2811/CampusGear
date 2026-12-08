import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { theme } from "@/constants/theme";
import type { Equipment } from "@/types/equipment";
import { formatMoney } from "@/utils/formatMoney";
import { AppButton } from "@/components/AppButton";

type EquipmentCardProps = {
  equipment: Equipment;
  quantity?: number;
  onAdd?: () => void;
  onPress?: () => void;
  addError?: string | null;
};

export function EquipmentCard({
  equipment,
  quantity = 0,
  onAdd,
  onPress,
  addError = null,
}: EquipmentCardProps) {
  return (
    <View style={styles.card}>
      <Pressable onPress={onPress}>
        <Image
          source={equipment.image}
          style={styles.image}
          resizeMode="cover"
        />

        {quantity > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {quantity}
            </Text>
          </View>
        )}
      </Pressable>

      <View style={styles.body}>
        <Pressable onPress={onPress}>
          <Text style={styles.name}>
            {equipment.name}
          </Text>
        </Pressable>

        <Text
          style={styles.desc}
          numberOfLines={2}
        >
          {equipment.description}
        </Text>

        <Text style={styles.deposit}>
          Cọc {formatMoney(equipment.deposit)}
        </Text>

        <Text
          style={[
            styles.stock,
            {
              color:
                equipment.stock > 0
                  ? theme.colors.success
                  : theme.colors.danger,
            },
          ]}
        >
          {equipment.stock > 0
            ? `Còn ${equipment.stock} máy`
            : "Hết máy"}
        </Text>

        {onAdd && (
          <AppButton
            title="+ Thêm"
            onPress={onAdd}
            disabled={addError !== null}
          />
        )}

        {onAdd && addError && (
          <Text style={styles.error}>
            {addError}
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: theme.spacing.md,
    gap: theme.spacing.sm,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    elevation: 2,
  },

  image: {
    width: "100%",
    height: 130,
    borderRadius: theme.radius.sm,
  },

  body: {
    gap: theme.spacing.xs,
  },

  name: {
    fontSize: 16,
    fontWeight: "700",
    color: theme.colors.text,
  },

  desc: {
    fontSize: 13,
    color: theme.colors.muted,
  },

  deposit: {
    fontSize: 15,
    fontWeight: "700",
    color: theme.colors.primary,
  },

  stock: {
    fontSize: 13,
    fontWeight: "600",
  },

  badge: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: theme.colors.primary,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },

  badgeText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },

  error: {
    fontSize: 12,
    color: theme.colors.danger,
  },
});
