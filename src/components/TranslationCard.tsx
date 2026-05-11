"use client"

import type React from "react"
import { View, Text, StyleSheet, TouchableOpacity, Platform } from "react-native"
import { useTheme } from "../context/ThemeContext"
import { CopyIcon, ShareIcon } from "./icons"

interface TranslationCardProps {
  originalText: string
  translatedText: string
  onCopyOriginal?: () => void
  onCopyTranslated?: () => void
  onShare?: () => void
  showAIDisclaimer?: boolean
}

const TranslationCard: React.FC<TranslationCardProps> = ({
  originalText,
  translatedText,
  onCopyOriginal,
  onCopyTranslated,
  onShare,
  showAIDisclaimer = true,
}) => {
  const { colors } = useTheme()

  return (
    <View style={[styles.container, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={styles.section}>
        <View style={styles.headerRow}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Osmanlıca</Text>
          {onCopyOriginal && (
            <TouchableOpacity onPress={onCopyOriginal} style={styles.iconButton}>
              <CopyIcon width={20} height={20} stroke={colors.primary} />
            </TouchableOpacity>
          )}
        </View>
        <Text style={[styles.originalText, { color: colors.text }]}>{originalText}</Text>
      </View>

      <View style={[styles.divider, { backgroundColor: colors.border }]} />

      <View style={styles.section}>
        <View style={styles.headerRow}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Türkçe</Text>
          {onCopyTranslated && (
            <TouchableOpacity onPress={onCopyTranslated} style={styles.iconButton}>
              <CopyIcon width={20} height={20} stroke={colors.primary} />
            </TouchableOpacity>
          )}
        </View>
        <Text style={[styles.translatedText, { color: colors.text }]}>{translatedText}</Text>
      </View>

      {showAIDisclaimer && (
        <View style={styles.disclaimerContainer}>
          <Text style={[styles.disclaimerText, { color: colors.text + "99" }]}>
            * Çeviri OpenAI GPT ile yapılmıştır.
          </Text>
        </View>
      )}

      {onShare && (
        <TouchableOpacity style={[styles.shareButton, { backgroundColor: colors.primary }]} onPress={onShare}>
          <ShareIcon width={20} height={20} stroke="#FFFFFF" />
          <Text style={styles.shareButtonText}>Paylaş</Text>
        </TouchableOpacity>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    borderWidth: 1,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  section: {
    marginBottom: 12,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  originalText: {
    fontSize: 18,
    lineHeight: 28,
    textAlign: "right",
    writingDirection: "rtl",
    fontFamily: Platform.OS === "ios" ? "System" : "normal",
  },
  translatedText: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: "left",
  },
  divider: {
    height: 1,
    marginVertical: 12,
  },
  iconButton: {
    padding: 4,
  },
  shareButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
    borderRadius: 8,
    marginTop: 16,
  },
  shareButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    marginLeft: 8,
  },
  disclaimerContainer: {
    marginTop: 8,
    marginBottom: 4,
  },
  disclaimerText: {
    fontSize: 12,
    fontStyle: "italic",
    textAlign: "right",
  },
})

export default TranslationCard
