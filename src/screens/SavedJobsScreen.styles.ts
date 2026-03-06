import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 30,
  },
  headerWrap: {
    marginTop: 2,
    marginBottom: 16,
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    marginBottom: 6,
    letterSpacing: 0.2,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 0,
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
