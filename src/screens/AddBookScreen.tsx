import React, { useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import { ScreenProps } from "../navigation/typesNavigation";
import { bookService } from "../services/bookService";
import { formStyles } from "../styles/appStyles";
import { NewBook } from "../types/book";

type Props = ScreenProps<"AddBook">;

type BookForm = {
  title: string;
  author: string;
  year: string;
  genre: string;
};

export const AddBookScreen = ({ navigation }: Props) => {
  const [form, setForm] = useState<BookForm>({
    title: "",
    author: "",
    year: "",
    genre: "",
  });

  const [saving, setSaving] = useState<boolean>(false);

  const handleInputChange = (key: keyof BookForm, value: string) => {
    setForm({
      ...form,
      [key]: value,
    });
  };

  const handleSave = async (): Promise<void> => {
    const title = form.title.trim();
    const author = form.author.trim();
    const genre = form.genre.trim();
    const yearNumber = Number(form.year);

    if (
      title === "" ||
      author === "" ||
      form.year.trim() === "" ||
      genre === ""
    ) {
      Alert.alert(
        "Campos incompletos",
        "Por favor, llena todos los campos obligatorios.",
      );
      return;
    }

    if (isNaN(yearNumber)) {
      Alert.alert("Año inválido", "Ingresa un año válido en números.");
      return;
    }

    if (yearNumber < 1000 || yearNumber > 2100) {
      Alert.alert("Año fuera de rango", "El año debe estar entre 1000 y 2100.");
      return;
    }

    const newBook: NewBook = {
      title,
      author,
      year: yearNumber,
      genre,
    };

    try {
      setSaving(true);

      await bookService.create(newBook);

      Alert.alert("Éxito", "Libro guardado correctamente.");
      navigation.goBack();
    } catch (error) {
      Alert.alert("Error", "No se pudo guardar el libro.");
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        style={formStyles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View>
          <Text style={formStyles.heroTitle}>Agrega un libro</Text>

          <Text style={formStyles.heroSubtitle}>
            Completa la información para guardarlo en tu biblioteca.
          </Text>
        </View>

        <Text style={formStyles.label}>Título *</Text>
        <TextInput
          style={formStyles.input}
          value={form.title}
          onChangeText={(value) => handleInputChange("title", value)}
          placeholder="Ejemplo: Clean Code"
          maxLength={80}
        />

        <Text style={formStyles.label}>Autor *</Text>
        <TextInput
          style={formStyles.input}
          value={form.author}
          onChangeText={(value) => handleInputChange("author", value)}
          placeholder="Ejemplo: Robert C. Martin"
          maxLength={80}
        />

        <Text style={formStyles.label}>Año *</Text>
        <TextInput
          style={formStyles.input}
          value={form.year}
          onChangeText={(value) => handleInputChange("year", value)}
          placeholder="Ejemplo: 2008"
          keyboardType="numeric"
          maxLength={4}
        />

        <Text style={formStyles.label}>Género *</Text>
        <TextInput
          style={formStyles.input}
          value={form.genre}
          onChangeText={(value) => handleInputChange("genre", value)}
          placeholder="Ejemplo: Programación"
          maxLength={50}
        />

        <TouchableOpacity
          style={formStyles.primaryButton}
          onPress={handleSave}
          disabled={saving}
        >
          <Text style={formStyles.primaryButtonText}>
            {saving ? "Guardando..." : "Guardar Libro"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={formStyles.secondaryButton}
          onPress={() => navigation.goBack()}
          disabled={saving}
        >
          <Text style={formStyles.secondaryButtonText}>Cancelar</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
