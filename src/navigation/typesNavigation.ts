import { NativeStackScreenProps } from "@react-navigation/native-stack";

export type RootStackParamList = {
  List: undefined;
  AddBook: undefined;
};

export type ScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;
