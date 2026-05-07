import React from "react";
import { StyleSheet, Text, View } from "react-native";

export function AcercaDeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Acerca de</Text>

      <View style={styles.card}>
        <Text style={styles.appName}>BookList App v1.0</Text>

        <Text style={styles.description}>
          Esta aplicación fue desarrollada en React Native con React Navigation.
          Permite navegar entre pantallas usando Bottom Tabs y Stack Navigator.
          Además, pasa los datos del libro seleccionado hacia la pantalla de
          detalle mediante parámetros de ruta.
        </Text>

        <View style={styles.row}>
          <Text style={styles.label}>Integrante 1:</Text>
          <Text style={styles.value}>María Fernanda Montilva</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Integrante 2:</Text>
          <Text style={styles.value}>Nombre de tu compañero</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Carrera:</Text>
          <Text style={styles.value}>Ingeniería Informática</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Materia:</Text>
          <Text style={styles.value}>Aplicaciones Móviles</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Tema:</Text>
          <Text style={styles.value}>React Navigation</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 22,
    backgroundColor: "#f4f6f8",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 18,
    color: "#222",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 14,
    elevation: 3,
  },
  appName: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 12,
    color: "#222",
  },
  description: {
    fontSize: 15,
    color: "#444",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 22,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    paddingVertical: 12,
  },
  label: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#555",
  },
  value: {
    fontSize: 15,
    color: "#222",
    maxWidth: "55%",
    textAlign: "right",
  },
});
