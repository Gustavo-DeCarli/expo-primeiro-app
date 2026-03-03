import { Link } from "expo-router";
import { View, Text, StyleSheet } from "react-native";

export default function NotFound () {
    return (
        <View style={style.container}>
            <Text>Página não encontrada!</Text>
            <Link href='/'style={style.button}>Voltar</Link>
        </View>
    )
}

const style = StyleSheet.create({
    container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: 'pink'
  },
  button: {
    backgroundColor: 'blue',
    color: 'white',
    borderWidth: 1,
    borderRadius: 5,
    padding: 10
  }
})
