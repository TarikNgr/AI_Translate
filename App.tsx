import { NavigationContainer } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { StatusBar } from "react-native"
import { SafeAreaProvider } from "react-native-safe-area-context"
import HomeScreen from "./src/screens/HomeScreen"
import TextTranslationScreen from "./src/screens/TextTranslationScreen"
import ImageTranslationScreen from "./src/screens/ImageTranslationScreen"
import CameraScreen from "./src/screens/CameraScreen"
import ResultScreen from "./src/screens/ResultScreen"
import { ThemeProvider } from "./src/context/ThemeContext"
import { RootStackParamList } from "./src/types/navigation"

const Stack = createNativeStackNavigator<RootStackParamList>()

const App = () => {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <NavigationContainer>
          <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />
          <Stack.Navigator
            initialRouteName="Home"
            screenOptions={{
              headerShown: false,
              animation: "slide_from_right",
              contentStyle: { backgroundColor: 'transparent' }
            }}
          >
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="TextTranslation" component={TextTranslationScreen} />
            <Stack.Screen name="ImageTranslation" component={ImageTranslationScreen} />
            <Stack.Screen name="Camera" component={CameraScreen} />
            <Stack.Screen name="Result" component={ResultScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </ThemeProvider>
    </SafeAreaProvider>
  )
}

export default App
