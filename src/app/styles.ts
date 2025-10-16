import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    height: 70,
    paddingBottom: 10, // Espaço para o texto não ficar colado na borda
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  navItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  iconPlaceholder: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#e0e0e0", // Um placeholder cinza para o ícone
  },
  navText: {
    fontSize: 12,
    color: "#592549",
    marginTop: 5,
  },
});