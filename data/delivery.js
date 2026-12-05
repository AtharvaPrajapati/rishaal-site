export function deliverySettings() {
  try {
    const url = new URL(process.env.ENQUIRY_WEBHOOK_URL);
    if (url.protocol === "https:" && process.env.ENQUIRIES_ENABLED === "true")
      return { url, token: process.env.ENQUIRY_WEBHOOK_TOKEN };
  } catch {}
  return null;
}
