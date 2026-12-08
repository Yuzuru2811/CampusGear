import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { theme } from "@/constants/theme";

type QuantityStepperProps = {
  value: number;
  onIncrease: () => void;
  onDecrease: () => void;
  canIncrease?: boolean;
  canDecrease?: boolean;
};

export function QuantityStepper({
  value,
  onIncrease,
  onDecrease,
  canIncrease = true,
  canDecrease = true,
}: QuantityStepperProps) {
  return (
    <View style={styles.container}>
      <Pressable
        onPress={onDecrease}
        disabled={!canDecrease}
        style={[
          styles.button,
          !canDecrease && styles.disabled,
        ]}
      >
        <Text style={styles.symbol}>−</Text>
      </Pressable>

      <Text style={styles.value}>
        {value}
      </Text>

      <Pressable
        onPress={onIncrease}
        disabled={!canIncrease}
        style={[
          styles.button,
          !canIncrease && styles.disabled,
        ]}
      >
        <Text style={styles.symbol}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.md,
  },

  button: {
    width: 36,
    height: 36,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },

  disabled: {
    opacity: 0.35,
  },

  symbol: {
    fontSize: 22,
    fontWeight: "700",
    color: theme.colors.primary,
  },

  value: {
    fontSize: 16,
    fontWeight: "700",
    color: theme.colors.text,
    minWidth: 20,
    textAlign: "center",
  },
});
