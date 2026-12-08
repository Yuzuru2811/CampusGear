import {
  StyleSheet,
  Text,
  View,
} from "react-native";

import { theme } from "@/constants/theme";

type StatusTimelineProps = {
  statuses: readonly string[];
  currentStep: number;
};

export function StatusTimeline({
  statuses,
  currentStep,
}: StatusTimelineProps) {
  return (
    <View style={styles.container}>
      {statuses.map((status, index) => {
        const completed = index < currentStep;
        const active = index === currentStep;
        const reached = index <= currentStep;

        return (
          <View key={status} style={styles.row}>
            <View style={styles.markerColumn}>
              <View
                style={[
                  styles.circle,
                  reached && styles.circleActive,
                ]}
              >
                <Text
                  style={[
                    styles.number,
                    reached && styles.numberActive,
                  ]}
                >
                  {completed ? "✓" : index + 1}
                </Text>
              </View>

              {index < statuses.length - 1 && (
                <View
                  style={[
                    styles.line,
                    completed && styles.lineActive,
                  ]}
                />
              )}
            </View>

            <View style={styles.content}>
              <Text
                style={[
                  styles.label,
                  active && styles.activeLabel,
                  completed && styles.completedLabel,
                ]}
              >
                {status}
              </Text>

              <Text style={styles.description}>
                {completed
                  ? "Hoàn thành"
                  : active
                    ? "Trạng thái hiện tại"
                    : "Đang chờ"}
              </Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 0,
  },

  row: {
    flexDirection: "row",
    gap: theme.spacing.md,
    minHeight: 68,
  },

  markerColumn: {
    width: 36,
    alignItems: "center",
  },

  circle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.colors.border,
    alignItems: "center",
    justifyContent: "center",
  },

  circleActive: {
    backgroundColor: theme.colors.primary,
  },

  number: {
    color: theme.colors.muted,
    fontWeight: "700",
  },

  numberActive: {
    color: "#FFFFFF",
  },

  line: {
    width: 3,
    flex: 1,
    backgroundColor: theme.colors.border,
  },

  lineActive: {
    backgroundColor: theme.colors.primary,
  },

  content: {
    flex: 1,
    gap: theme.spacing.xs,
    paddingTop: 4,
    paddingBottom: theme.spacing.lg,
  },

  label: {
    fontSize: 16,
    fontWeight: "600",
    color: theme.colors.muted,
  },

  activeLabel: {
    fontWeight: "700",
    color: theme.colors.primary,
  },

  completedLabel: {
    color: theme.colors.success,
  },

  description: {
    fontSize: 13,
    color: theme.colors.muted,
  },
});
