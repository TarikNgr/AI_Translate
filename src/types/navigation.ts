import type { NativeStackNavigationProp } from "@react-navigation/native-stack"
import type { RouteProp } from "@react-navigation/native"

export type RootStackParamList = {
  Home: undefined
  TextTranslation: undefined
  ImageTranslation: undefined
  Camera: undefined
  Result: {
    photoPath: string
    photoWidth: number
    photoHeight: number
  }
}

export type RootStackNavigationProp = NativeStackNavigationProp<RootStackParamList>

export type ResultScreenRouteProp = RouteProp<RootStackParamList, "Result">

export type RootStackScreenProps<T extends keyof RootStackParamList> = {
  navigation: NativeStackNavigationProp<RootStackParamList, T>
  route: RouteProp<RootStackParamList, T>
}
