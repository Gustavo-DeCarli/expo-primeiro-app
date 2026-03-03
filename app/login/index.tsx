import { Link, useRouter } from "expo-router";
import { Text, View, StyleSheet, Button } from "react-native";

export default function Index() {
  const router = useRouter();
  
  const onPress = () => {
    router.push('/56')
  }


  return (
    <View
      style={style.container}
    >
      <Text style={style.titulo}>Tela principal</Text>
      <Link href={'/list'}
      style={style.button}
      >List</Link>
      <Link href={'/1'}
      style={style.button}
      >ID 1</Link>
      <Link href={{
        pathname: '/[id]',
        params: {id: 53, color: 'green'}
      
      }}
      style={style.button}
      >ID 2</Link>
      <Button 
        title="Clique para detalhes"
        onPress={onPress}
      />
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
