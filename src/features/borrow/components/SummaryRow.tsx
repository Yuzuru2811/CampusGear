import {
  StyleSheet,
  Text,
  View,
} from "react-native";

import { theme } from "@/constants/theme";
import { formatMoney } from "@/utils/formatMoney";

type SummaryRowProps = {
  label: string;
  value: number;
  strong?: boolean;
};

export function SummaryRow({
  label,
  value,
  strong = false,
}: SummaryRowProps) {
  return (
    <View style={styles.row}>
      <Text
        style={[
          styles.label,
          strong && styles.strong,
        ]}
      >
        {label}
      </Text>

      <Text
        style={[
          styles.value,
          strong && styles.strong,
        ]}
      >
        {formatMoney(value)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: theme.spacing.sm,
  },

  label: {
    fontSize: 15,
    color: theme.colors.muted,
  },

  value: {
    fontSize: 15,
    fontWeight: "600",
    color: theme.colors.text,
  },

  strong: {
    fontSize: 18,
    fontWeight: "700",
    color: theme.colors.primary,
  },
});
