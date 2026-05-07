import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

import { AddBookScreen } from "../screens/AddBookScreen";
import { ListScreen } from "../screens/ListScreen";
import { RootStackParamList } from "./typesNavigation";

const Stack = createNativeStackNavigator<RootStackParamList>();

export function StackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: "#1f4e79",
        },
        headerTintColor: "#ffffff",
        headerTitleAlign: "center",
        headerTitleStyle: {
          fontWeight: "bold",
          fontSize: 20,
        },
      }}
    >
      <Stack.Screen
        name="List"
        component={ListScreen}
        options={{ title: "Mi Librería" }}
      />

      <Stack.Screen
        name="AddBook"
        component={AddBookScreen}
        options={{ title: "Nuevo Libro" }}
      />
    </Stack.Navigator>
  );
}
