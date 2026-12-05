import { enquiryTypes } from "../../../data/site.js";
import { deliverySettings } from "../../../data/delivery.js";
export async function POST(request) {
  const settings = deliverySettings();
  if (!settings) return new Response(null, { status: 503 });
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return new Response(null, { status: 415 });
  const reader = request.body?.getReader();
  if (!reader) return new Response(null, { status: 400 });
  const chunks = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > 24000) {
        await reader.cancel();
        return new Response(null, { status: 413 });
      }
      chunks.push(value);
    }
    const raw = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    const data = {};
    const limits = {
      fullName: 100,
      company: 160,
      email: 254,
      market: 100,
      phone: 40,
      type: 100,
      message: 3000,
    };
    for (const [key, limit] of Object.entries(limits)) {
      const value = raw[key] ?? "";
      if (
        typeof value !== "string" ||
        value.length > limit ||
        (!value.trim() && key !== "phone")
      )
        return new Response(null, { status: 422 });
      data[key] = value.trim();
    }
    if (
      !/^\S+@[^\s@]+\.[^\s@]+$/.test(data.email) ||
      !enquiryTypes.includes(data.type)
    )
      return new Response(null, { status: 422 });
    try {
      const result = await fetch(settings.url, {
        method: "POST",
        redirect: "error",
        headers: {
          "Content-Type": "application/json",
          ...(settings.token
            ? { Authorization: "Bearer " + settings.token }
            : {}),
        },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(10000),
      });
      return new Response(null, { status: result.ok ? 204 : 502 });
    } catch {
      return new Response(null, { status: 502 });
    }
  } catch {
    return new Response(null, { status: 400 });
  }
}
