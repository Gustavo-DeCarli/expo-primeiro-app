import { useLocalSearchParams, useRouter } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";
import {listaLinks} from "../../vetor"

export default function id () {
    const router = useRouter();
    const {id, color} = useLocalSearchParams();
    const idNumero = +id 
    const dados = listaLinks.find(item => item.id == idNumero);

    const voltar = () => {
        router.back()
    }
    return (
    <View style={[style.container, {backgroundColor: color}]}>
        <Text>{idNumero}</Text>
        <Text>Produto: {dados.title}</Text>
        <Text>Detalhes: {dados.details}</Text>

        <Button 
            title="Voltar"
        onPress={voltar}
        />
    </View>
    ) 
}

const style = StyleSheet.create({
    container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  }
})