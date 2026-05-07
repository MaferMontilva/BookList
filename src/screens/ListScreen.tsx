import { useFocusEffect } from "@react-navigation/native";
import React, { useCallback, useMemo, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import { ScreenProps } from "../navigation/typesNavigation";
import { bookService } from "../services/bookService";
import { appStyles } from "../styles/appStyles";
import { Book } from "../types/book";

type Props = ScreenProps<"List">;

export function ListScreen({ navigation }: Props) {
  const [books, setBooks] = useState<Book[]>([]);
  const [searchText, setSearchText] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const loadBooks = async (): Promise<void> => {
    try {
      setLoading(true);
      const data = await bookService.getAll();
      setBooks(data);
    } catch (error) {
      console.error("Error al cargar los libros:", error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadBooks();
    }, []),
  );

  const filteredBooks = useMemo(() => {
    const search = searchText.trim().toLowerCase();

    if (search === "") {
      return books;
    }

    return books.filter((book) => {
      return (
        book.title.toLowerCase().includes(search) ||
        book.author.toLowerCase().includes(search)
      );
    });
  }, [books, searchText]);

  const getCounterText = (): string => {
    if (searchText.trim() !== "") {
      return `${filteredBooks.length} resultado(s) encontrado(s)`;
    }

    return `${books.length} libro(s) en tu biblioteca`;
  };

  const getEmptyMessage = (): string => {
    if (searchText.trim() !== "") {
      return "No se encontraron libros con esa búsqueda.";
    }

    return "Aún no hay libros registrados. Presiona + para agregar uno.";
  };

  const renderBook = ({ item }: { item: Book }) => {
    return (
      <View style={appStyles.card}>
        <Text style={appStyles.bookTitle}>{item.title}</Text>
        <Text style={appStyles.bookAuthor}>por {item.author}</Text>

        <View style={appStyles.row}>
          <Text style={appStyles.yearBadge}>{item.year.toString()}</Text>
          <Text style={appStyles.genreBadge}>{item.genre}</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={appStyles.container}>
      <View style={appStyles.searchContainer}>
        <Text style={appStyles.searchIcon}>🔍</Text>

        <TextInput
          style={appStyles.searchInput}
          placeholder="Buscar por título o autor..."
          placeholderTextColor="#d1d5db"
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      <Text style={appStyles.counterText}>{getCounterText()}</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#1f4e79" />
      ) : (
        <FlatList
          data={filteredBooks}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderBook}
          ListEmptyComponent={
            <Text style={appStyles.emptyText}>{getEmptyMessage()}</Text>
          }
          contentContainerStyle={appStyles.listContent}
        />
      )}

      <TouchableOpacity
        style={appStyles.fab}
        onPress={() => navigation.navigate("AddBook")}
      >
        <Text style={appStyles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}
