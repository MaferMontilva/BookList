import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>BookList</Text>
      <Text style={styles.subtitle}>Mi Biblioteca Personal</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F4F7FA",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1F4E79",
  },
  subtitle: {
    fontSize: 18,
    marginTop: 8,
    color: "#555",
  },
});
