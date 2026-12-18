export default async function handler(req, res) {
  res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate=300");
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });
  const q = typeof req.query.q === "string" ? req.query.q.trim().slice(0, 180) : "";
  if (!q) return res.status(400).json({ error: "Missing q parameter" });
  const key = process.env.GOOGLE_MAPS_API_KEY;
  if (!key) return res.status(503).json({ error: "Google Places is not configured" });
  try {
    const response = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Goog-Api-Key": key, "X-Goog-FieldMask": "places.displayName,places.formattedAddress,places.location" },
      body: JSON.stringify({ textQuery: q, maxResultCount: 7 })
    });
    const data = await response.json();
    if (!response.ok) return res.status(response.status).json({ error: "Places request failed" });
    return res.status(200).json({ places: data.places || [] });
  } catch {
    return res.status(502).json({ error: "Places service temporarily unavailable" });
  }
}