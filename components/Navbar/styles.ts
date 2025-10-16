import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "rgba(239, 234, 248, 0.29)",
    height: 100,
    paddingBottom: 10, // Espaço para o texto não ficar colado na borda
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  navItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 4, // Reduzindo o espaçamento para acomodar 5 itens
  },
  navItemActive: {
    // Adiciona uma borda no topo para destacar o item ativo
    borderTopWidth: 3,
    paddingTop: 3, // Compensa a altura da borda para manter o alinhamento
    borderTopColor: "#6A1B9A",
  },
  iconPlaceholder: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#e0e0e0", // Um placeholder cinza para o ícone
  },
  navText: {
    fontSize: 10, // Diminuindo a fonte para evitar quebra de linha
    color: "#592549b4",
    marginTop: 0,
    fontWeight: 'bold',
  },
  navTextActive:{
    // Usando uma cor mais vibrante e sólida para o estado ativo
    color: "#6A1B9A", 
  },

  navIcon: {
    width: 28,
    height: 28,
    resizeMode: 'contain', // Garante que o ícone se ajuste bem
  },
  navIconActive: {
    // Muda a cor do ícone quando ativo. Funciona bem com ícones PNG de cor única.
    tintColor: "#6A1B9A",
  }
});
