import { colors } from "./colors";
import { spacing, radius } from "./metrics";

export const cardStyle = {
  backgroundColor: colors.card,
  borderRadius: radius.lg,
  padding: spacing.lg,
  borderWidth: 1,
  borderColor: colors.border,
};

export const innerCardStyle = {
  backgroundColor: colors.cardInner,
  borderRadius: radius.md,
  padding: spacing.md,
  borderWidth: 1,
  borderColor: colors.border,
};

export const buttonStyle = {
  backgroundColor: colors.border,
  borderRadius: radius.md,
  paddingVertical: spacing.md,
  alignItems: "center",
};