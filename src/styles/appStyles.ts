import { StyleSheet } from "react-native";

export const colors = {
  primary: "#1f4e79",
  primaryStrong: "#0066cc",
  secondary: "#f4f6f8",
  white: "#ffffff",
  text: "#1f2933",
  muted: "#6b7280",
  border: "#d1d5db",
  success: "#d1fae5",
  lightBlue: "#e0f2fe",
  blueText: "#1f4e79",
  greenText: "#2f7d46",
};

export const appStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.secondary,
    paddingHorizontal: 18,
    paddingTop: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 16,
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    marginBottom: 18,
    height: 50,
  },

  searchIcon: {
    fontSize: 20,
    marginRight: 10,
  },

  searchInput: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
  },

  counterText: {
    color: colors.muted,
    marginBottom: 14,
    fontSize: 15,
  },

  listContent: {
    paddingBottom: 115,
  },

  emptyText: {
    textAlign: "center",
    color: colors.muted,
    marginTop: 40,
    fontSize: 16,
    lineHeight: 22,
  },

  card: {
    backgroundColor: colors.white,
    paddingVertical: 20,
    paddingHorizontal: 18,
    borderRadius: 14,
    marginBottom: 18,
    borderLeftWidth: 5,
    borderLeftColor: colors.primaryStrong,
    elevation: 3,
  },

  bookTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 6,
  },

  bookAuthor: {
    fontSize: 15,
    color: colors.text,
    marginBottom: 14,
  },

  row: {
    flexDirection: "row",
    gap: 10,
  },

  yearBadge: {
    backgroundColor: colors.lightBlue,
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 14,
    color: colors.blueText,
    fontSize: 14,
  },

  genreBadge: {
    backgroundColor: colors.success,
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 14,
    color: colors.greenText,
    fontSize: 14,
  },

  fab: {
    position: "absolute",
    right: 28,
    bottom: 32,
    backgroundColor: colors.primaryStrong,
    width: 68,
    height: 68,
    borderRadius: 34,
    justifyContent: "center",
    alignItems: "center",
    elevation: 6,
  },

  fabText: {
    color: colors.white,
    fontSize: 40,
    marginTop: -5,
  },

  infoCard: {
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: 18,
    elevation: 3,
  },

  infoTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.text,
    marginBottom: 10,
    textAlign: "center",
  },

  infoText: {
    fontSize: 15,
    color: colors.muted,
    lineHeight: 22,
    textAlign: "center",
    marginBottom: 22,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 12,
  },

  infoRow: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingVertical: 10,
  },

  infoLabel: {
    fontSize: 14,
    fontWeight: "bold",
    color: colors.muted,
  },

  infoValue: {
    fontSize: 15,
    color: colors.text,
    marginTop: 3,
  },
});

export const formStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.secondary,
    padding: 18,
  },

  heroTitle: {
    fontSize: 26,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 4,
  },

  heroSubtitle: {
    fontSize: 14,
    color: colors.muted,
    marginBottom: 22,
  },

  label: {
    fontSize: 13,
    fontWeight: "bold",
    color: colors.text,
    marginBottom: 6,
  },

  input: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 12,
    marginBottom: 14,
  },

  primaryButton: {
    backgroundColor: colors.primary,
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 8,
  },

  secondaryButton: {
    backgroundColor: colors.white,
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },

  primaryButtonText: {
    color: colors.white,
    fontWeight: "bold",
  },

  secondaryButtonText: {
    color: colors.text,
    fontWeight: "bold",
  },
});
