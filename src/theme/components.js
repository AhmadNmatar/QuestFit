import { spacing, radius } from "./metrics";

export function getCardStyleSearch(colors) { 
  return {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  };
}

export function getInnerCardStyle(colors) {
  return {
    backgroundColor: colors.cardInner,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  };
}

export function getButtonStyle(colors) {
  return {  
    backgroundColor: colors.border,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    alignItems: "center",
  };
}