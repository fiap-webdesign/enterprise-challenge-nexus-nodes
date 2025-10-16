import { usePathname, useRouter } from "expo-router";
import { Image, ImageSourcePropType, Text, TouchableOpacity, View } from "react-native";
import { styles } from "./styles";

interface NavItemProps {
  label: string;
  iconSource: ImageSourcePropType;
  isActive: boolean;
  onPress: () => void;
}

// Componente de item de navegação individual
const NavItem = ({ label, iconSource, isActive, onPress }: NavItemProps) => (
  <TouchableOpacity style={[styles.navItem, isActive && styles.navItemActive]} onPress={onPress}>
    {/* Aplica o estilo 'navIconActive' se o item estiver ativo */}
    <Image source={iconSource} style={[styles.navIcon, isActive && styles.navIconActive]} />
    <Text style={[styles.navText, isActive && styles.navTextActive]}>{label}</Text>
  </TouchableOpacity>
);

// Definindo os itens de navegação fora do componente para melhor organização
const navItems = [
  {
    label: "EXERCÍCIOS",
    iconSource: require('../../assets/images/Slow motion video.png'),
    href: "/", // A tela inicial (index) corresponde a "/"
  },
  {
    label: "DICAS",
    iconSource: require('../../assets/images/Sports gymnastics.png'),
    href: "/dicas", // Rota para a tela de dicas
  },
  {
    label: "ENVIAR",
    iconSource: require('../../assets/images/Vector.png'),
    href: "/enviar", // Rota para a tela de enviar
  },
  {
    label: "RANKING",
    iconSource: require('../../assets/images/Social leaderboard.png'),
    href: "/ranking", // Rota para a tela de ranking
  },
  {
    label: "PERFIL",
    iconSource: require('../../assets/images/Sentiment satisfied alt.png'),
    href: "/perfil", // Rota para a tela de perfil
  },
];

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <View style={styles.container}>
      {navItems.map((item) => (
        <NavItem
          key={item.label}
          label={item.label}
          iconSource={item.iconSource}
          isActive={pathname === item.href}
          onPress={() => router.replace(item.href as any)}
        />
      ))}
    </View>
  );
}
