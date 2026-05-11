"use client"

import { useState, useRef, useEffect } from "react"
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Keyboard,
} from "react-native"
import { useNavigation } from "@react-navigation/native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import Clipboard from "@react-native-clipboard/clipboard"
import { useTheme } from "../context/ThemeContext"
import Header from "../components/Header"
import TranslationCard from "../components/TranslationCard"
import OttomanKeyboard from "../components/OttomanKeyboard"
import { translateOttomanToTurkish } from "../services/openai"
import { shareTranslation } from "../utils/shareUtils"
import { LanguageIcon, CloseIcon } from "../components/icons"
import type { RootStackNavigationProp } from "../types/navigation"

const TextTranslationScreen = () => {
  const navigation = useNavigation<RootStackNavigationProp>()
  const { colors } = useTheme()
  const insets = useSafeAreaInsets()
  const [inputText, setInputText] = useState("")
  const [translatedText, setTranslatedText] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [showResult, setShowResult] = useState(false)
  const [showKeyboard, setShowKeyboard] = useState(true)
  const [cursorPosition, setCursorPosition] = useState(0)
  const [autoScroll, setAutoScroll] = useState(false)
  const inputRef = useRef<TextInput>(null)
  const scrollViewRef = useRef<ScrollView>(null)

  const diacritics = ["َ", "ِ", "ُ", "ً", "ٍ", "ٌ", "ّ", "ْ", "ٰ", "ٓ"]

  useEffect(() => {
    if (showKeyboard && scrollViewRef.current && autoScroll) {
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true })
      }, 300)
    }
  }, [showKeyboard, autoScroll])

  const handleTranslate = async () => {
    if (!inputText.trim()) {
      Alert.alert("Uyarı", "Lütfen çevirmek istediğiniz Osmanlıca metni girin.")
      return
    }

    setIsLoading(true)

    try {
      const result = await translateOttomanToTurkish(inputText)

      if (result.error) {
        throw new Error(result.error)
      }

      setTranslatedText(result.translatedText)
      setShowResult(true)

      setShowKeyboard(false)

      if (scrollViewRef.current) {
        setTimeout(() => {
          scrollViewRef.current?.scrollTo({ y: 0, animated: true })
        }, 300)
      }
    } catch (error: any) {
      Alert.alert("Hata", error.message || "Çeviri yapılırken bir hata oluştu.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleClear = () => {
    setInputText("")
    setTranslatedText("")
    setShowResult(false)
  }

  const handleKeyPress = (key: string) => {
    if (diacritics.includes(key)) {
      if (cursorPosition > 0 && cursorPosition <= inputText.length) {
        const prevChar = inputText.charAt(cursorPosition - 1)

        if (diacritics.includes(prevChar)) {
          return
        }

        const textBefore = inputText.substring(0, cursorPosition)
        const textAfter = inputText.substring(cursorPosition)

        const newText = textBefore + key + textAfter
        setInputText(newText)
        setCursorPosition(cursorPosition + 1)
      }
    } else {
      const textBefore = inputText.substring(0, cursorPosition)
      const textAfter = inputText.substring(cursorPosition)

      const newText = textBefore + key + textAfter
      setInputText(newText)
      setCursorPosition(cursorPosition + 1)
    }
  }

  const handleBackspace = () => {
    if (cursorPosition > 0) {
      const textBefore = inputText.substring(0, cursorPosition - 1)
      const textAfter = inputText.substring(cursorPosition)

      setInputText(textBefore + textAfter)
      setCursorPosition(cursorPosition - 1)
    }
  }

  const handleSpace = () => {
    const textBefore = inputText.substring(0, cursorPosition)
    const textAfter = inputText.substring(cursorPosition)

    setInputText(textBefore + " " + textAfter)
    setCursorPosition(cursorPosition + 1)
  }

  const handlePaste = async () => {
    try {
      const clipboardContent = await Clipboard.getString()
      if (clipboardContent) {
        const textBefore = inputText.substring(0, cursorPosition)
        const textAfter = inputText.substring(cursorPosition)

        const newText = textBefore + clipboardContent + textAfter
        setInputText(newText)
        setCursorPosition(cursorPosition + clipboardContent.length)
      }
    } catch (error) {
      console.error("Yapıştırma hatası:", error)
    }
  }

  const handleSelectionChange = (event: any) => {
    setCursorPosition(event.nativeEvent.selection.start)
  }

  const handleInputFocus = () => {
    Keyboard.dismiss()
    setShowKeyboard(true)
    setAutoScroll(true)
  }

  const toggleKeyboard = () => {
    setShowKeyboard(!showKeyboard)
  }

  const handleCopyOriginal = () => {
    Clipboard.setString(inputText)
    Alert.alert("Kopyalandı", "Osmanlıca metin panoya kopyalandı.")
  }

  const handleCopyTranslated = () => {
    Clipboard.setString(translatedText)
    Alert.alert("Kopyalandı", "Türkçe çeviri panoya kopyalandı.")
  }

  const handleShare = async () => {
    try {
      await shareTranslation({
        originalText: inputText,
        translatedText: translatedText,
        title: "Osmanlıca Metin Çevirisi"
      })
    } catch (error: any) {
      Alert.alert("Paylaşım Hatası", error.message)
    }
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title="Osmanlıca Çevirisi" />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardAvoidingView}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
      >
        <ScrollView
          ref={scrollViewRef}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: showKeyboard ? 20 : Math.max(insets.bottom, 24) },
          ]}
        >
          {showResult && (
            <TranslationCard
              originalText={inputText}
              translatedText={translatedText}
              onCopyOriginal={handleCopyOriginal}
              onCopyTranslated={handleCopyTranslated}
              onShare={handleShare}
              showAIDisclaimer={true}
            />
          )}

          <View style={styles.inputContainer}>
            <Text style={[styles.inputLabel, { color: colors.text }]}>Osmanlıca Metin</Text>
            <View style={[styles.textInputContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <TextInput
                ref={inputRef}
                style={[
                  styles.textInput,
                  {
                    color: colors.text,
                    textAlign: "right",
                    writingDirection: "rtl",
                  },
                ]}
                placeholder="اسمانلیجه متنی گیرینیز..."
                placeholderTextColor={colors.text + "80"}
                value={inputText}
                onChangeText={setInputText}
                multiline
                textAlignVertical="top"
                autoCorrect={false}
                showSoftInputOnFocus={false}
                onFocus={handleInputFocus}
                onSelectionChange={handleSelectionChange}
                selection={{ start: cursorPosition, end: cursorPosition }}
              />
              {inputText.length > 0 && (
                <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
                  <CloseIcon width={20} height={20} stroke={colors.text + "80"} />
                </TouchableOpacity>
              )}
            </View>
            <TouchableOpacity style={styles.keyboardToggle} onPress={toggleKeyboard}>
              <Text style={[styles.keyboardToggleText, { color: colors.primary }]}>
                {showKeyboard ? "Klavyeyi Gizle" : "Osmanlıca Klavyeyi Göster"}
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[
              styles.translateButton,
              {
                backgroundColor: colors.secondary,
                opacity: inputText.trim() ? 1 : 0.7,
              },
            ]}
            onPress={handleTranslate}
            disabled={!inputText.trim() || isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <>
                <LanguageIcon stroke="#FFFFFF" />
                <Text style={styles.translateButtonText}>Türkçeye Çevir</Text>
              </>
            )}
          </TouchableOpacity>
        </ScrollView>

        {showKeyboard && (
          <OttomanKeyboard
            onKeyPress={handleKeyPress}
            onBackspace={handleBackspace}
            onSpace={handleSpace}
            onPaste={handlePaste}
          />
        )}
      </KeyboardAvoidingView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 16,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },
  textInputContainer: {
    borderRadius: 12,
    borderWidth: 1,
    minHeight: 150,
    padding: 12,
  },
  textInput: {
    fontSize: 18,
    minHeight: 120,
    fontFamily: Platform.OS === "ios" ? "System" : "normal",
  },
  clearButton: {
    position: "absolute",
    top: 12,
    left: 12,
    padding: 4,
  },
  translateButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  translateButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 16,
    marginLeft: 8,
  },
  keyboardToggle: {
    alignSelf: "center",
    marginTop: 8,
    padding: 8,
  },
  keyboardToggleText: {
    fontSize: 14,
    fontWeight: "500",
  },
})

export default TextTranslationScreen
