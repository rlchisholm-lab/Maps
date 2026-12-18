export default function handler(_req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({ googleMapsBrowserKey: process.env.GOOGLE_MAPS_BROWSER_KEY || null });
}