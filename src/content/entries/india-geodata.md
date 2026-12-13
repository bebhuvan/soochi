---
name: India Geodata
url: https://github.com/yashveeeeeeer/india-geodata
blurb: Open geospatial and election data for India, from village boundaries to constituency results, ready to download, plus an in-browser map maker
kind: dataset
orgType: individual
topics: [land, elections, environment, transport]
geography: [india]
licensing: partly-open
license: Varies by dataset
access: free
people:
  - name: Yashveer Singh
    url: https://github.com/yashveeeeeeer
links:
  - label: Web Portal
    url: https://yashveeeeeeer.github.io/india-geodata/
  - label: India Map Maker
    url: https://yashveeeeeeer.github.io/india-geodata/maps/
  - label: GitHub Releases
    url: https://github.com/yashveeeeeeer/india-geodata/releases
retrieval:
  bulkDownload: true
  formats: [parquet, geojson, shp, pmtiles, geotiff, csv, gpkg]
coverage:
  updated: irregular
related: [datameet, survey-of-india-maps]
added: 2026-09-15
status: live
verifiedAt: 2026-12-13
---

India Geodata is an open-access collection curated by Yashveer Singh that gathers geospatial data for India into one place and converts it into analysis-friendly formats.

It pulls together layers from official sources (Survey of India, Local Government Directory, ISRO Bhuvan, Forest Survey of India, WRIS, the Election Commission) and civic data projects (DataMeet, SHRUG, TCPD, OpenStreetMap). The site is organised into 14 sections:
- **Administrative & Electoral**: State, district, subdistrict, block, gram panchayat, village and habitation boundaries, historical state boundaries, parliamentary and assembly constituencies, and election results from several sources.
- **Population & Census**: Census 2011 boundaries and WorldPop population density.
- **Environment & Water**: Forest cover, coastal regulation zones, air quality monitor coverage, cyclone tracks, earthquakes, elevation, flood inventories, rivers, watersheds and water bodies.
- **Infrastructure & Services**: Roads, railways and waterways, energy, urban areas, post offices, police, health and education facilities, and nightlights.
- **India Map Maker**: A zero-install, in-browser tool that turns pasted tabular data into choropleth maps exported as PNG, SVG or PDF.

Files come as GeoParquet, GeoJSON, Shapefile, PMTiles and GeoTIFF, with some in CSV, GeoPackage and TopoJSON. Licences vary by dataset (CC0, CC BY, CC BY-NC-SA, GODL and source-specific terms such as TCPD's non-commercial terms), so check each dataset's page before reuse.
