import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  outerWrap: {
    marginBottom: 14,
  },
  card: {
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
  },
  tapArea: {
    borderRadius: 16,
  },
  tapAreaPressed: {
    opacity: 0.92,
    transform: [{ scale: 0.995 }],
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  logoImage: {
    width: 46,
    height: 46,
    borderRadius: 12,
    marginRight: 12,
  },
  logoFallback: {
    width: 46,
    height: 46,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  logoText: {
    fontWeight: "700",
    fontSize: 17,
  },
  companyWrap: {
    flex: 1,
  },
  company: {
    fontSize: 13,
    marginBottom: 3,
  },
  title: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: "700",
  },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 7,
    marginBottom: 12,
  },
  metaChip: {
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 7,
  },
  metaText: {
    fontSize: 12,
    fontWeight: "600",
  },
  salary: {
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 12,
  },
  actionRow: {
    flexDirection: "row",
    gap: 9,
  },
  ghostBtn: {
    flex: 1,
    minHeight: 44,
    borderRadius: 13,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  ghostBtnDisabled: {
    opacity: 0.65,
  },
  buttonPressed: {
    opacity: 0.86,
    transform: [{ scale: 0.98 }],
  },
  ghostBtnText: {
    fontSize: 14,
    fontWeight: "700",
  },
  primaryBtn: {
    flex: 1.3,
    minHeight: 44,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryBtnDisabled: {
    opacity: 0.65,
  },
  primaryBtnText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
});
