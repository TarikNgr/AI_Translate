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
  Platform,
  Alert,
} from "react-native"
import { useNavigation, useRoute } from "@react-navigation/native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import Clipboard from "@react-native-clipboard/clipboard"
import { useTheme } from "../context/ThemeContext"
import Header from "../components/Header"
import TranslationCard from "../components/TranslationCard"
import { CameraIcon, SaveIcon } from "../components/icons"
import { performOCR, translateOttomanToTurkish } from "../services/openai"
import { shareTranslation } from "../utils/shareUtils"
import type { RootStackNavigationProp, ResultScreenRouteProp } from "../types/navigation"

const ResultScreen = () => {
  const navigation = useNavigation<RootStackNavigationProp>()
  const route = useRoute<ResultScreenRouteProp>()
  const { colors } = useTheme()
  const insets = useSafeAreaInsets()
  const [isAnalyzing, setIsAnalyzing] = useState(true)
  const [translatedText, setTranslatedText] = useState("")
  const [originalText, setOriginalText] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [stage, setStage] = useState<"ocr" | "translation" | "complete">("ocr")

  const { photoPath, photoWidth, photoHeight } = route.params || {}

  useEffect(() => {
    const analyzeImage = async () => {
      if (!photoPath) {
        setIsAnalyzing(false)
        setError("Fotoğraf bulunamadı")
        return
      }

      try {
        setStage("ocr")
        setIsAnalyzing(true)

        const ocrResult = await performOCR(photoPath)

        if (ocrResult.error) {
          throw new Error(ocrResult.error)
        }

        setOriginalText(ocrResult.originalText)

        setStage("translation")

        const translationResult = await translateOttomanToTurkish(ocrResult.originalText)

        if (translationResult.error) {
          throw new Error(translationResult.error)
        }

        setTranslatedText(translationResult.translatedText)
        setStage("complete")
      } catch (err: any) {
        setError(err.message || "Görüntü analiz edilirken bir hata oluştu")
        console.error("Görüntü analiz hatası:", err)
      } finally {
        setIsAnalyzing(false)
      }
    }

    analyzeImage()
  }, [photoPath])

  const handleRetake = () => {
    navigation.navigate("Camera")
  }

  const handleSave = () => {
    Alert.alert("Bilgi", "Kaydetme özelliği henüz entegre edilmedi.")
    navigation.navigate("Home")
  }

  const handleCopyOriginal = () => {
    Clipboard.setString(originalText)
    Alert.alert("Kopyalandı", "Osmanlıca metin panoya kopyalandı.")
  }

  const handleCopyTranslated = () => {
    Clipboard.setString(translatedText)
    Alert.alert("Kopyalandı", "Türkçe çeviri panoya kopyalandı.")
  }

  const handleShare = async () => {
    try {
      await shareTranslation({
        originalText: originalText,
        translatedText: translatedText,
        title: "Osmanlıca Görüntü Çevirisi",
      })
    } catch (error: any) {
      Alert.alert("Paylaşım Hatası", error.message)
    }
  }

  const photoUri = Platform.OS === "ios" ? photoPath : `file://${photoPath}`

  const getLoadingText = () => {
    switch (stage) {
      case "ocr":
        return "Görüntüdeki metin analiz ediliyor..."
      case "translation":
        return "Metin Türkçe'ye çevriliyor..."
      default:
        return "İşleniyor..."
    }
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title="Çeviri Sonucu" />

      <ScrollView contentContainerStyle={[styles.scrollContent, { paddingBottom: Math.max(insets.bottom, 24) }]}>
        <View style={[styles.imageContainer, { borderColor: colors.border }]}>
          {photoPath ? (
            <Image source={{ uri: photoUri }} style={styles.capturedImage} resizeMode="contain" />
          ) : (
            <View style={[styles.placeholderImage, { backgroundColor: colors.border }]} />
          )}
        </View>

        {isAnalyzing ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={[styles.loadingText, { color: colors.text }]}>{getLoadingText()}</Text>
          </View>
        ) : error ? (
          <View style={[styles.messageContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.messageText, { color: colors.text }]}>Hata: {error}</Text>
          </View>
        ) : originalText ? (
          <TranslationCard
            originalText={originalText}
            translatedText={translatedText}
            onCopyOriginal={handleCopyOriginal}
            onCopyTranslated={handleCopyTranslated}
            onShare={handleShare}
            showAIDisclaimer={true}
          />
        ) : (
          <View style={[styles.messageContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.messageText, { color: colors.text }]}>
              Görüntüde metin bulunamadı veya tanınamadı.
            </Text>
          </View>
        )}

        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={handleRetake}
          >
            <CameraIcon stroke={colors.primary} />
            <Text style={[styles.actionButtonText, { color: colors.text }]}>Yeniden Çek</Text>
          </TouchableOpacity>

          {originalText && (
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.secondary }]} onPress={handleSave}>
              <SaveIcon stroke="#FFFFFF" />
              <Text style={styles.saveButtonText}>Kaydet</Text>
            </TouchableOpacity>
          )}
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
    padding: 16,
  },
  imageContainer: {
    borderWidth: 1,
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 24,
  },
  capturedImage: {
    width: "100%",
    height: 250,
  },
  placeholderImage: {
    width: "100%",
    height: 250,
  },
  loadingContainer: {
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  loadingText: {
    fontSize: 16,
    marginTop: 16,
    textAlign: "center",
  },
  messageContainer: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 24,
  },
  messageText: {
    fontSize: 16,
    textAlign: "center",
    lineHeight: 22,
  },
  actionsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
  },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    borderRadius: 12,
    marginHorizontal: 8,
    borderWidth: 1,
  },
  actionButtonText: {
    fontWeight: "600",
    fontSize: 16,
    marginLeft: 8,
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 16,
    marginLeft: 8,
  },
})

export default ResultScreen
