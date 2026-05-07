import React from "react";
import { Text, View } from "react-native";

import { appStyles } from "../styles/appStyles";

export function DetailScreen() {
  return (
    <View style={appStyles.container}>
      <Text style={appStyles.title}>BookList</Text>

      <View style={appStyles.infoCard}>
        <Text style={appStyles.infoTitle}>Mi Biblioteca Personal</Text>

        <Text style={appStyles.infoText}>
          Aplicación móvil desarrollada en React Native con TypeScript y SQLite.
          Permite registrar libros, consultar la lista guardada y realizar
          búsquedas por título o autor.
        </Text>

        <Text style={appStyles.sectionTitle}>Integrantes del grupo</Text>

        <View style={appStyles.infoRow}>
          <Text style={appStyles.infoLabel}>Integrante 1:</Text>
          <Text style={appStyles.infoValue}>María Montilva</Text>
        </View>

        <View style={appStyles.infoRow}>
          <Text style={appStyles.infoLabel}>Integrante 2:</Text>
          <Text style={appStyles.infoValue}>Kevin Villega</Text>
        </View>

        <View style={appStyles.infoRow}>
          <Text style={appStyles.infoLabel}>Integrante 3:</Text>
          <Text style={appStyles.infoValue}>Mario Molina</Text>
        </View>

        <View style={appStyles.infoRow}>
          <Text style={appStyles.infoLabel}>Proyecto:</Text>
          <Text style={appStyles.infoValue}>
            BookList - Mi Biblioteca Personal
          </Text>
        </View>
      </View>
    </View>
  );
}
