# Crusty Maps

A mobile-friendly map app built without Google APIs or Google API keys.

## Features

- Interactive maps with MapLibre GL JS and OpenFreeMap map tiles/styles.
- Place and address search using Photon.
- Nearby named places using OpenStreetMap data through Overpass API.
- Optional browser geolocation, only after the visitor taps the location button.
- Responsive layout for phones, tablets, and desktop.

## Deploy to Vercel

1. Import this GitHub repository into Vercel.
2. Keep the project root at the repository root.
3. Deploy. No Google account, Google API key, or Google billing setup is needed.

## Services used

- **MapLibre GL JS** — open-source map renderer.
- **OpenFreeMap** — map style and vector tiles.
- **Photon** — place/address search based on OpenStreetMap data.
- **Overpass API** — nearby OpenStreetMap points of interest.

These are third-party services, so availability, rate limits, and usage policies apply. The app does not send requests to Google.

## Current limitations

This is an open-map alternative, not a full Google Maps/Earth replacement. Google Street View and Google's photorealistic 3D are not included. Satellite imagery and turn-by-turn routing are not currently implemented.

## Local development

Install the Vercel CLI and run:

```sh
npm install
npx vercel dev
```
