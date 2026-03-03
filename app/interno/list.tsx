import { Link } from "expo-router";
import { View, Text, StyleSheet } from "react-native";

export default function ListScreen () {
    return (
        <View>
            <Text>List Screen</Text>
            <Link href={'/me'}
                  style={style.button}
                  >Next
            </Link>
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
