/**
 * Builds t("section.key", { name }) over one messages file.
 * Placeholders are written {name}. An unknown key returns the key itself, so it is easy to spot.
 */
export function createTranslator(messages) {
  return (key, vars) => {
    const value = key.split(".").reduce((node, part) => node?.[part], messages);
    if (typeof value !== "string") {
      if (process.env.NODE_ENV !== "production") console.error(`Missing translation: ${key}`);
      return key;
    }
    return vars ? value.replace(/\{(\w+)\}/g, (match, name) => vars[name] ?? match) : value;
  };
}
