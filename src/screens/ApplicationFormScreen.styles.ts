import { StyleSheet } from "react-native";

export interface ApplicationFormThemeColors {
  background: string;
  text: string;
  textMuted: string;
  primary: string;
  primaryText: string;
  border: string;
  surface: string;
  danger: string;
  shadow: string;
  primarySoft: string;
}

export const createApplicationFormStyles = (colors: ApplicationFormThemeColors) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.background,
    },
    keyboardWrap: {
      flex: 1,
    },
    container: {
      padding: 16,
      paddingBottom: 34,
    },
    detailsCard: {
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderWidth: 1,
      borderRadius: 22,
      padding: 16,
      marginBottom: 18,
    },
    logoWrap: {
      width: 62,
      height: 62,
      borderRadius: 20,
      alignItems: "center",
      justifyContent: "center",
      alignSelf: "center",
      marginBottom: 10,
      overflow: "hidden",
    },
    logoImage: {
      width: 62,
      height: 62,
    },
    logoFallbackText: {
      fontSize: 24,
      fontWeight: "700",
    },
    detailsTitle: {
      fontSize: 25,
      fontWeight: "700",
      color: colors.text,
      marginBottom: 4,
      letterSpacing: 0.2,
      textAlign: "center",
    },
    companyText: {
      fontSize: 14,
      color: colors.textMuted,
      textAlign: "center",
      marginBottom: 14,
    },
    infoGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8,
      marginBottom: 16,
    },
    infoCard: {
      width: "48.5%",
      borderRadius: 14,
      paddingHorizontal: 12,
      paddingVertical: 10,
      borderWidth: 1,
      borderColor: "transparent",
    },
    infoCardFull: {
      width: "100%",
    },
    infoLabel: {
      color: colors.textMuted,
      fontSize: 11,
      fontWeight: "600",
      letterSpacing: 0.2,
      marginBottom: 4,
    },
    infoValue: {
      color: colors.text,
      fontSize: 14,
      fontWeight: "600",
      lineHeight: 20,
    },
    sectionLabel: {
      color: colors.text,
      fontSize: 16,
      fontWeight: "700",
      marginBottom: 8,
    },
    sectionBody: {
      color: colors.textMuted,
      fontSize: 15,
      lineHeight: 23,
      marginBottom: 14,
    },
    bulletItem: {
      color: colors.textMuted,
      fontSize: 15,
      lineHeight: 23,
      marginBottom: 5,
    },
    sectionGap: {
      marginTop: 10,
    },
    skillsRow: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 7,
      marginBottom: 14,
    },
    skillChip: {
      backgroundColor: colors.primarySoft,
      borderRadius: 999,
      paddingHorizontal: 11,
      paddingVertical: 7,
    },
    skillText: {
      color: colors.primary,
      fontSize: 13,
      fontWeight: "600",
    },
    formHeading: {
      fontSize: 18,
      fontWeight: "700",
      color: colors.primary,
      marginBottom: 12,
      letterSpacing: 0.1,
    },
    formCard: {
      borderWidth: 1,
      borderRadius: 22,
      padding: 16,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.08,
      shadowRadius: 20,
      elevation: 2,
    },
    fieldWrap: {
      marginBottom: 12,
    },
    input: {
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderWidth: 1,
      borderRadius: 16,
      paddingHorizontal: 16,
      paddingVertical: 13,
      fontSize: 16,
      color: colors.text,
    },
    textArea: {
      minHeight: 132,
    },
    inputError: {
      borderColor: colors.danger,
    },
    errorText: {
      marginTop: 6,
      marginLeft: 2,
      fontSize: 12,
      color: colors.danger,
    },
    submitBtn: {
      minHeight: 52,
      borderRadius: 16,
      alignItems: "center",
      justifyContent: "center",
      marginTop: 10,
      backgroundColor: colors.primary,
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.18,
      shadowRadius: 16,
      elevation: 4,
    },
    submitBtnText: {
      color: colors.primaryText,
      fontWeight: "700",
      fontSize: 16,
    },
    submitBtnDisabled: {
      opacity: 0.65,
    },
    submitBtnPressed: {
      opacity: 0.9,
      transform: [{ scale: 0.985 }],
    },
  });
