import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerWrap: {
    marginTop: 4,
    marginBottom: 14,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  topBarTitle: {
    fontSize: 30,
    fontWeight: "700",
    letterSpacing: 0.2,
  },
  secondaryTitle: {
    fontSize: 21,
    fontWeight: "600",
    marginBottom: 4,
    letterSpacing: 0.1,
  },
  topBarSubtitle: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  topBarActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  topActionBtn: {
    borderWidth: 1,
    borderRadius: 14,
    minHeight: 38,
    minWidth: 38,
    paddingHorizontal: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  iconActionBtn: {
    minWidth: 38,
    width: 38,
    paddingHorizontal: 0,
  },
  topActionBtnPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.97 }],
  },
  heroCard: {
    borderWidth: 1,
    borderRadius: 22,
    padding: 16,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 2,
  },
  topActionText: {
    fontSize: 14,
    lineHeight: 16,
    fontWeight: "700",
    textAlign: "center",
  },
  heroMetaRow: {
    flexDirection: "row",
    marginTop: 12,
  },
  heroPill: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  heroPillText: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.1,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 30,
  },
  centerWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingText: {
    marginTop: 12,
    fontSize: 15,
  },
  emptyWrap: {
    borderWidth: 1,
    borderRadius: 20,
    padding: 20,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 15,
    lineHeight: 22,
  },
});
