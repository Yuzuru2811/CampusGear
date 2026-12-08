import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
} from "react-native";
import { theme } from "@/constants/theme";

type ChipOption<T extends string> = {
  value: T;
  label: string;
};

type ChipGroupProps<T extends string> = {
  options: ChipOption<T>[];
  selected: T;
  disabled?: boolean;
  onSelect: (value: T) => void;
};

export function ChipGroup<T extends string>({
  options,
  selected,
  onSelect,
  disabled = false,
}: ChipGroupProps<T>) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.group}
    >
      {options.map((option) => {
        const active = selected === option.value;

        return (
          <Pressable
            key={option.value}
            disabled={disabled}
            onPress={() => onSelect(option.value)}
            style={[
              styles.chip,
              active && styles.activeChip,
            ]}
          >
            <Text
              style={[
                styles.label,
                active && styles.activeLabel,
              ]}
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  group: {
    gap: theme.spacing.sm,
    alignItems: "center",
  },

  chip: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },

  activeChip: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },

  label: {
    color: theme.colors.muted,
    fontSize: 13,
    fontWeight: "600",
  },

  activeLabel: {
    color: "#FFFFFF",
  },
});
