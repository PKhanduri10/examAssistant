export type PageLanguage =
  | "english"
  | "hindi"
  | "mixed"
  | "unknown";

export function detectPageLanguage(
  text: string
): PageLanguage {

  const englishCharacters = (
    text.match(/[a-zA-Z]/g) || []
  ).length;

  const hindiCharacters = (
    text.match(/[\u0900-\u097F]/g) || []
  ).length;

  const totalCharacters =
    englishCharacters + hindiCharacters;

  if (totalCharacters < 10) {
    return "unknown";
  }

  const englishRatio =
    englishCharacters / totalCharacters;

  const hindiRatio =
    hindiCharacters / totalCharacters;

  if (englishRatio >= 0.80) {
    return "english";
  }

  if (hindiRatio >= 0.80) {
    return "hindi";
  }

  return "mixed";
}