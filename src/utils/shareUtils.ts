import Share from "react-native-share"

export interface ShareTranslationOptions {
  originalText: string
  translatedText: string
  title?: string
}

export const shareTranslation = async ({
  originalText,
  translatedText,
  title = "Osmanlıca Çeviri",
}: ShareTranslationOptions) => {
  try {
    const message = `
✨✨✨ ${title.toUpperCase()} ✨✨✨

📜 OSMANLI TÜRKÇESİ 📜
━━━━━━━━━━━━━━━━━━━━━
${originalText}

🔄 MODERN TÜRKÇE 🔄
━━━━━━━━━━━━━━━━━━
${translatedText}

🤖 Bu çeviri OpenAI GPT teknolojisi ile yapılmıştır.

📱 oTranslate ile geçmişten geleceğe köprü kurun! 📱
#OsmanlıcaÇeviri #TarihiMiras #DilBilimi
`

    await Share.open({
      title,
      message,
      subject: title,
    })

    return { success: true }
  } catch (error: any) {
    if (error.message === "User did not share") {
      return { success: false, canceled: true }
    }

    throw error
  }
}
