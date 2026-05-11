"use client"
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useTheme } from "../context/ThemeContext"
import Header from "../components/Header"
import { TextIcon, CameraIcon } from "../components/icons"
import type { RootStackNavigationProp } from "../types/navigation"

const HomeScreen = () => {
  const navigation = useNavigation<RootStackNavigationProp>()
  const { colors, theme } = useTheme()
  const insets = useSafeAreaInsets()

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title="Osmanlıca" showBackButton={false} />

      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingBottom: Math.max(insets.bottom, 24),
          },
        ]}
      >
        <View style={styles.logoContainer}>
          <Image source={require("../assets/logo.png")} style={styles.logo} resizeMode="contain" />
          <Text style={[styles.tagline, { color: colors.text }]}>Osmanlıca'dan Türkçe'ye, Geçmişten Geleceğe</Text>
        </View>

        <View style={styles.cardsContainer}>
          <TouchableOpacity
            style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => navigation.navigate("TextTranslation")}
          >
            <View style={[styles.iconContainer, { backgroundColor: colors.primary }]}>
              <TextIcon stroke="#FFFFFF" />
            </View>
            <Text style={[styles.cardTitle, { color: colors.text }]}>Metin Çevirisi</Text>
            <Text style={[styles.cardDescription, { color: colors.text }]}>Osmanlıca metinleri Türkçe'ye çevirin</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => navigation.navigate("Camera")}
          >
            <View
              style={[
                styles.iconContainer,
                {
                  backgroundColor: colors.secondary,
                  borderWidth: theme === "dark" ? 1 : 0,
                  borderColor: "#FFFFFF",
                },
              ]}
            >
              <CameraIcon stroke="#FFFFFF" />
            </View>
            <Text style={[styles.cardTitle, { color: colors.text }]}>Görüntü Çevirisi</Text>
            <Text style={[styles.cardDescription, { color: colors.text }]}>
              Fotoğraf çekerek veya galeriden seçerek çeviri yapın
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingTop: 24,
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 32,
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 16,
  },
  tagline: {
    fontSize: 16,
    textAlign: "center",
    paddingHorizontal: 32,
  },
  cardsContainer: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  card: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
})

export default HomeScreen
