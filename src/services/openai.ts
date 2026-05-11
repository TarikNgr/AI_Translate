import { Platform } from "react-native"
import RNFS from "react-native-fs"

const OPENAI_API_KEY = "YOUR_OPENAI_API_KEY_HERE" // Bunu kendi OpenAI API anahtarınızla değiştirin

export interface OCRResult {
  originalText: string
  error?: string
}

export interface TranslationResult {
  translatedText: string
  error?: string
}

export async function performOCR(imagePath: string): Promise<OCRResult> {
  try {
    const imageUri = Platform.OS === "ios" ? imagePath : `file://${imagePath}`

    const base64Image = await RNFS.readFile(imageUri, "base64")

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o",
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: "Bu görseldeki Osmanlıca metni, Arap harfleriyle dijital düz yazı olarak çıkartır mısın? Lütfen günümüz Türkçesine çevirmeden, sadece orijinal harflerle ver. Ekstra bir şey yazma bir OCR gibi sadece gördüğün metni yaz.",
              },
              {
                type: "image_url",
                image_url: {
                  url: `data:image/jpeg;base64,${base64Image}`,
                },
              },
            ],
          },
        ],
        max_tokens: 2000,
      }),
    })

    const data = await response.json()

    if (data.error) {
      throw new Error(data.error.message || "OpenAI API hatası")
    }

    const result = data.choices[0].message.content

    return {
      originalText: result,
    }
  } catch (error: any) {
    console.error("OCR hatası:", error)
    return {
      originalText: "",
      error: error.message || "Bilinmeyen bir hata oluştu",
    }
  }
}

export async function translateOttomanToTurkish(ottomanText: string): Promise<TranslationResult> {
  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: "Sen Osmanlıca metinleri modern Türkçe'ye çeviren bir dil uzmanısın. Sadece çeviriyi yap, ekstra açıklama yapma.",
          },
          {
            role: "user",
            content: `Aşağıdaki Osmanlıca metni modern Türkçe'ye çevir:\n\n${ottomanText}`,
          },
        ],
        max_tokens: 2000,
      }),
    })

    const data = await response.json()

    if (data.error) {
      throw new Error(data.error.message || "OpenAI API hatası")
    }

    const result = data.choices[0].message.content

    return {
      translatedText: result,
    }
  } catch (error: any) {
    console.error("Çeviri hatası:", error)
    return {
      translatedText: "",
      error: error.message || "Bilinmeyen bir hata oluştu",
    }
  }
}
