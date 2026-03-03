import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack>
    <Stack.Screen name="index" options={{title: "Home"}}/>
    <Stack.Screen name="List" options={{title: "List"}}/>
    <Stack.Screen name="Me" options={{title: "Me"}}/>
    <Stack.Screen name="[id]" options={{title: "Detalhes"}}/>
    <Stack.Screen name="+not-found" options={{title: "Página não encontrada"}}/>
  </Stack>;
}
