import { Link, useRouter } from "expo-router";
import { Text, View, StyleSheet, Button } from "react-native";
import {listaLinks} from "../../vetor"

export default function Index() {
  const router = useRouter();
  
  const onPress = (id) => {
     router.push({
      pathname: "/interno/[id]",
      params: { id }
    });
  }

  const listItems = listaLinks.map((obj, index) => (
        <>
          <Text style={style.titulo}>{obj.id}</Text>
          <Button 
            title="Clique para detalhes"
            onPress={() => onPress(obj.id)}
          />
        </>
      ));

  return (
    <View
      style={style.container}
    >
      {listItems}
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: 'pink'
  },
  titulo: {
    color: 'blue',    
  },
  button: {
    backgroundColor: 'blue',
    color: 'white',
    borderWidth: 1,
    borderRadius: 5,
    padding: 10
  }
})
