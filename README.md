# Crusty Maps

A Google-API-free interactive map project built with MapLibre GL JS and open geographic data.

## Current features

- Responsive search interface using Photon (OpenStreetMap-based geocoding).
- OpenFreeMap vector map styles with MapLibre GL JS.
- Globe projection and flat Mercator map modes.
- Optional 3D terrain using MapLibre demo elevation tiles.
- Optional 3D building extrusions where the active vector style exposes compatible building data.
- Esri World Imagery satellite layer.
- Optional US state boundary outlines.
- Browser geolocation, requested only after the visitor taps the location control.
- National Weather Service point forecasts for supported US locations.
- Recent radar overlay using RainViewer's public radar tile feed (availability and zoom are limited).
- USGS past-day earthquake feed.
- Live International Space Station position from Where the ISS At.
- Nearby OpenStreetMap points of interest through Overpass.
- Nearby Wikipedia article discovery.
- Panoramax street-level imagery entry point (coverage varies by area).
- Distance measurement between two map points.
- Saved places stored locally in the visitor's browser.

## Deploy to Vercel

1. Import this GitHub repository into Vercel.
2. Keep the project root at the repository root.
3. Deploy. No Google account, Google API key, or Google billing setup is required.

This project is a static frontend; no environment variables are required.

## Data providers and attribution

- MapLibre GL JS — map rendering.
- OpenFreeMap / OpenStreetMap contributors — vector map data and styles.
- Photon — place and address search.
- Overpass API — nearby OpenStreetMap features.
- National Weather Service — US forecasts.
- RainViewer — radar tiles. Please retain visible attribution to RainViewer; its public API is intended for personal, educational, and small community use.
- USGS — earthquake feed.
- Where the ISS At — ISS position.
- Wikipedia — nearby article search.
- Esri — satellite imagery.
- Panoramax — community street-level imagery.

These services are independent third parties. Availability, coverage, rate limits, and usage terms can change. Do not assume that every layer is available worldwide.

## Notes and limitations

- NWS forecasts mainly cover the United States.
- Satellite imagery is a separate imagery layer and may have different terms and update frequency than the base map.
- The globe is a 3D projection; it is not a photorealistic 3D Earth. The free 3D city view extrudes real mapped building footprints using available height data; it is not photographic 3D scanning, and building coverage/heights vary by location.
- Terrain and building data depend on external tile coverage and zoom level.
- Panoramax imagery is not available everywhere.
- Weather radar is provided by RainViewer and may be limited by current API policy, available frames, and maximum zoom.
- Saved places are stored in local browser storage and do not sync between devices.
- The street-level imagery button opens Panoramax; it does not guarantee a photo at the selected coordinate.
- The current build does not include turn-by-turn navigation, user accounts, cloud-synced bookmarks, or Google Street View.

## Local development

Install the Vercel CLI and run:

```sh
npm install
npx vercel dev
```


## New map and place-detail features

- Maptoolkit vector basemaps are available for the main street map, dark view, and hiking view. The Maptoolkit and OpenStreetMap credits remain visible on the map.
- Free 3D city buildings use OpenFreeMap vector tiles and OpenStreetMap building-height data, rendered directly by MapLibre GL JS. No Google API key or billing account is required.
- Selecting a visible building polygon opens a details panel. It combines feature properties with nearby OpenStreetMap tags and looks for a matching community image in Wikimedia Commons.
- The details panel can show a place name, address, phone number, website, opening hours, category, and photo when those fields exist in the open data.

### Important setup and coverage notes

- Maptoolkit's community basemap service is intended for public-facing front-end use and requires visible Maptoolkit and OpenStreetMap attribution. Its community service is best-effort.
- Building details depend on map style feature data and OpenStreetMap coverage. Many buildings do not have phone numbers, websites, or photos. The app does not invent missing information.
- Wikimedia Commons search may return no photo or an image that is not a verified photograph of the selected building; treat photos as community media rather than guaranteed property imagery.
