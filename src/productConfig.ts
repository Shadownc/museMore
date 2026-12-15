const rawMuseOnly = String(import.meta.env.VITE_MUSE_ONLY ?? "true").trim().toLowerCase();

export const productConfig = {
  museOnly: rawMuseOnly !== "false" && rawMuseOnly !== "0" && rawMuseOnly !== "off",
} as const;

export function isProviderVisible(providerId: string): boolean {
  return !productConfig.museOnly || providerId === "muse";
}
