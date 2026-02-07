import { translate } from "google-translate-api-x";

export interface TranslationResult {
  translatedText: string;
  detectedLanguage: "ru" | "tr";
}

export async function translateMessage(
  text: string
): Promise<TranslationResult | null> {
  try {
    // Detect language by auto-translating
    const detected = await translate(text, { to: "en" });
    const lang = detected.from.language.iso;

    if (lang === "ru") {
      const result = await translate(text, { from: "ru", to: "tr" });
      return { translatedText: result.text, detectedLanguage: "ru" };
    }

    if (lang === "tr") {
      const result = await translate(text, { from: "tr", to: "ru" });
      return { translatedText: result.text, detectedLanguage: "tr" };
    }

    return null;
  } catch (error) {
    console.error("Translation error:", error);
    return null;
  }
}
