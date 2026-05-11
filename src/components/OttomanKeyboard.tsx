"use client"

import type React from "react"
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useTheme } from "../context/ThemeContext"

interface OttomanKeyboardProps {
  onKeyPress: (key: string) => void
  onBackspace: () => void
  onSpace: () => void
  onPaste: () => void
}

const OttomanKeyboard: React.FC<OttomanKeyboardProps> = ({ onKeyPress, onBackspace, onSpace, onPaste }) => {
  const { colors } = useTheme()
  const insets = useSafeAreaInsets()

  const row1 = ["ا", "ب", "پ", "ت", "ث", "ج", "چ", "ح", "خ"]
  const row2 = ["د", "ذ", "ر", "ز", "ژ", "س", "ش", "ص", "ض"]
  const row3 = ["ط", "ظ", "ع", "غ", "ف", "ق", "ك", "گ", "ل"]
  const row4 = ["م", "ن", "و", "ه", "لا", "ی", "ء", "آ", "إ"]
  const row5 = ["ئ", "ؤ", "ة", "أ", "ى", "ـ", "،", ".", "؟"]

  const diacritics = ["َ", "ِ", "ُ", "ً", "ٍ", "ٌ", "ّ", "ْ", "ٰ", "ٓ"]

  const renderKey = (char: string, isHareke = false) => (
    <TouchableOpacity
      key={char}
      style={[
        styles.key,
        isHareke ? styles.harekeKey : {},
        {
          backgroundColor: isHareke ? colors.primary + "20" : colors.card,
          borderColor: colors.border,
        },
      ]}
      onPress={() => onKeyPress(char)}
    >
      <Text style={[styles.keyText, isHareke ? styles.harekeText : {}, { color: colors.text }]}>
        {isHareke ? `ب${char}` : char}
      </Text>
    </TouchableOpacity>
  )

  const renderRow = (chars: string[]) => <View style={styles.keyboardRow}>{chars.map((char) => renderKey(char))}</View>

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
          paddingBottom: Math.max(insets.bottom, 10),
        },
      ]}
    >
      <View style={[styles.harekesContainer, { borderColor: colors.border }]}>
        <Text style={[styles.harekesTitle, { color: colors.text }]}>Harekeler:</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.harekesScroll}>
          {diacritics.map((char) => renderKey(char, true))}
        </ScrollView>
      </View>

      {renderRow(row1)}
      {renderRow(row2)}
      {renderRow(row3)}
      {renderRow(row4)}
      {renderRow(row5)}

      <View style={styles.keyboardRow}>
        <TouchableOpacity
          style={[styles.specialKey, { backgroundColor: colors.primary, flex: 1 }]}
          onPress={onBackspace}
        >
          <Text style={styles.specialKeyText}>Sil</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.specialKey, { backgroundColor: colors.secondary, flex: 2 }]} onPress={onSpace}>
          <Text style={styles.specialKeyText}>Boşluk</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.specialKey, { backgroundColor: colors.primary, flex: 1 }]} onPress={onPaste}>
          <Text style={styles.specialKeyText}>Yapıştır</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    padding: 4,
    borderTopWidth: 1,
    borderTopColor: "#ccc",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  harekesContainer: {
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 8,
    padding: 8,
  },
  harekesTitle: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
  },
  harekesScroll: {
    paddingBottom: 4,
  },
  keyboardRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 4,
  },
  key: {
    width: 36,
    height: 42,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
    margin: 2,
    borderWidth: 1,
  },
  harekeKey: {
    width: 42,
    height: 42,
    backgroundColor: "rgba(0,0,0,0.05)",
  },
  keyText: {
    fontSize: 20,
    textAlign: "center",
  },
  harekeText: {
    fontSize: 18,
  },
  specialKey: {
    height: 42,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
    margin: 2,
  },
  specialKeyText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
})

export default OttomanKeyboard
