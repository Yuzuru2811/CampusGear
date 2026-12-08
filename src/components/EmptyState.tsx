import {
  StyleSheet,
  Text,
  View,
} from "react-native";

import { theme } from "@/constants/theme";
import { AppButton } from "./AppButton";

type EmptyStateProps = {
  title: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function EmptyState({
  title,
  message,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <View style={styles.box}>
      <Text style={styles.title}>
        {title}
      </Text>

      {message && (
        <Text style={styles.message}>
          {message}
        </Text>
      )}

      {actionLabel && onAction && (
        <AppButton
          title={actionLabel}
          onPress={onAction}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    alignItems: "center",
    padding: 32,
    gap: theme.spacing.md,
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    color: theme.colors.text,
    textAlign: "center",
  },

  message: {
    color: theme.colors.muted,
    textAlign: "center",
  },
});
