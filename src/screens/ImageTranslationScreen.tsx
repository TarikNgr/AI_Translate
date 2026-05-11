"use client"

import { useState, useEffect } from "react"
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  ActivityIndicator,
  Alert,
  StatusBar,
} from "react-native"
import { useNavigation } from "@react-navigation/native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useTheme } from "../context/ThemeContext"
import Header from "../components/Header"
import TranslationCard from "../components/TranslationCard"
import { CameraIcon, LanguageIcon, CloseIcon } from "../components/icons"
import type { RootStackNavigationProp } from "../types/navigation"

interface SelectedImage {
  uri: string
  width: number
  height: number
  mime: string
  path: string
}

const ImageTranslationScreen = () => {
  const navigation = useNavigation<RootStackNavigationProp>()
  const { colors, theme } = useTheme()
  const insets = useSafeAreaInsets()
  const [selectedImage, setSelectedImage] = useState<SelectedImage | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [showResult, setShowResult] = useState(false)
  const [translatedText, setTranslatedText] = useState("")
  const [originalText, setOriginalText] = useState("")
  const [statusBarStyle, setStatusBarStyle] = useState<"light-content" | "dark-content">(
    theme === "dark" ? "light-content" : "dark-content",
  )

  useEffect(() => {
    setStatusBarStyle(theme === "dark" ? "light-content" : "dark-content")
  }, [theme])

  const handleCameraPress = () => {
    navigation.navigate("Camera")
  }

  const handleTranslate = () => {
    if (!selectedImage) {
      Alert.alert("Uyarı", "Lütfen önce bir görüntü seçin.")
      return
    }

    setIsLoading(true)

    try {
      setTimeout(() => {
        setIsLoading(false)
        Alert.alert("Bilgi", "OCR ve çeviri API'si henüz entegre edilmedi.")
      }, 1000)
    } catch (error) {
      setIsLoading(false)
      Alert.alert("Hata", "Görüntü analiz edilirken bir hata oluştu.")
    }
  }

  const handleClear = () => {
    setSelectedImage(null)
    setTranslatedText("")
    setOriginalText("")
    setShowResult(false)
  }

  const handleCopyOriginal = () => {
    //
  }

  const handleCopyTranslated = () => {
    //
  }

  const handleShare = () => {
    //
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={statusBarStyle} translucent backgroundColor="transparent" />
      <Header title="Görüntü Çevirisi" />

      <ScrollView contentContainerStyle={[styles.scrollContent, { paddingBottom: Math.max(insets.bottom, 24) }]}>
        {selectedImage ? (
          <View style={styles.imagePreviewContainer}>
            <View style={[styles.imageContainer, { borderColor: colors.border }]}>
              <Image source={{ uri: selectedImage.uri }} style={styles.selectedImage} resizeMode="contain" />
              <TouchableOpacity
                style={[styles.clearImageButton, { backgroundColor: colors.primary }]}
                onPress={handleClear}
              >
                <CloseIcon width={16} height={16} stroke="#FFFFFF" />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[styles.translateButton, { backgroundColor: colors.secondary }]}
              onPress={handleTranslate}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <>
                  <LanguageIcon stroke="#FFFFFF" />
                  <Text style={styles.translateButtonText}>Çevir</Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.placeholderContainer}>
            <TouchableOpacity
              style={[styles.cameraButton, { backgroundColor: colors.primary }]}
              onPress={handleCameraPress}
            >
              <CameraIcon stroke="#FFFFFF" width={32} height={32} />
              <Text style={styles.cameraButtonText}>Fotoğraf Çek</Text>
            </TouchableOpacity>
            <Text style={[styles.placeholderText, { color: colors.text + "80" }]}>
              Çevirmek istediğiniz Türkçe metni içeren bir görüntü çekin
            </Text>
          </View>
        )}

        {showResult && (
          <TranslationCard
            originalText={originalText}
            translatedText={translatedText}
            onCopyOriginal={handleCopyOriginal}
            onCopyTranslated={handleCopyTranslated}
            onShare={handleShare}
          />
        )}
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
    padding: 16,
  },
  placeholderContainer: {
    height: 300,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  cameraButton: {
    width: 180,
    height: 180,
    borderRadius: 90,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  cameraButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 16,
    marginTop: 12,
  },
  placeholderText: {
    textAlign: "center",
    fontSize: 16,
  },
  imagePreviewContainer: {
    marginBottom: 24,
  },
  imageContainer: {
    borderWidth: 1,
    borderRadius: 12,
    overflow: "hidden",
    position: "relative",
  },
  selectedImage: {
    width: "100%",
    height: 250,
  },
  clearImageButton: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  translateButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
  },
  translateButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 16,
    marginLeft: 8,
  },
})

export default ImageTranslationScreen
