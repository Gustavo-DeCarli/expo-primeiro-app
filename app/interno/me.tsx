import { View, Text, StyleSheet } from "react-native";

export default function Me () {
    return (
        <View>
            <Text>Me Screen</Text>
        </View>
    )
}

const style = StyleSheet.create({
    container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: 'pink'
  }
})
