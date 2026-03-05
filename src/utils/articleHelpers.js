export function getSourceName(url = "") {
  try {
    const host = new URL(url).hostname.replace("www.", "");
    return host.split(".")[0].toUpperCase();
  } catch {
    return "VNEWS";
  }
}

export function limitWords(text = "", min = 50, max = 60) {
  if (!text) return "";

  const clean = text.replace(/\s+/g, " ").trim();
  const words = clean.split(" ");

  if (words.length <= max) return clean;

  return words.slice(0, max).join(" ") + "…";
}
