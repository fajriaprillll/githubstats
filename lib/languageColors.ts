const colorsMap = new Map<string, string>();
let fetchPromise: Promise<void> | null = null;

async function loadColors(): Promise<void> {
  try {
    const res = await fetch(
      "https://raw.githubusercontent.com/ozh/github-colors/master/colors.json"
    );
    if (!res.ok) return;
    const data = (await res.json()) as Record<string, { color?: string } | undefined>;
    Object.entries(data).forEach(([lang, val]) => {
      if (val && val.color) {
        colorsMap.set(lang.toLowerCase(), val.color);
      }
    });
  } catch {
    // Handle fetch errors silently
  }
}

export async function getLanguageColor(lang: string): Promise<string> {
  if (!lang) return "#8b8b8b";
  const key = lang.toLowerCase();

  // If map is already populated, return immediately
  if (colorsMap.size > 0) {
    return colorsMap.get(key) || "#8b8b8b";
  }

  // Trigger loading if not already in progress
  if (!fetchPromise) {
    fetchPromise = loadColors();
  }

  try {
    await fetchPromise;
  } catch {
    // Handle resolution errors silently
  }

  return colorsMap.get(key) || "#8b8b8b";
}
