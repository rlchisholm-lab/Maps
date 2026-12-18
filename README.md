# Crusty Maps

A mobile-friendly map app using MapLibre GL JS and OpenFreeMap, with optional Google Places search through a Vercel serverless endpoint.

## Deploy to Vercel

1. Import this GitHub repository into Vercel.
2. Keep the project root at the repository root.
3. Deploy. The basic map and fallback place search work without Google credentials.
4. For Google Places search, enable **Places API (New)** in a Google Cloud project and add the server-side environment variable below in Vercel, then redeploy.

## Environment variables

- `GOOGLE_MAPS_API_KEY` — server-side key for Places API (New). Restrict it to Places API (New). Do not put this key in frontend code.
- `GOOGLE_MAPS_BROWSER_KEY` — reserved for optional browser-side Google Maps features. If used, restrict by HTTP referrer and the specific Maps JavaScript API.

The current starter frontend does not require a Google browser key. It uses Photon as a search fallback when Google Places is not configured.

## Local development

Install the Vercel CLI, then run:

```sh
npm install
npx vercel dev
```

## Notes

- Map tiles and geocoding rely on third-party services and their availability/terms.
- Google Maps Platform may require billing and can incur usage charges. Set quotas and budget alerts before enabling it.
- Location access is requested only after the visitor taps the location button.
- This is a starter deployment, not a full Google Earth replacement. Satellite imagery, Street View, 3D buildings, saved places, and route planning are not included in this initial repository commit.
