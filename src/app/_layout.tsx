import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      {/* A linha mais importante: desativa o cabeçalho padrão para a tela 'index' */}
      <Stack.Screen name="index" options={{ headerShown: false }} />
    </Stack>
  );
}