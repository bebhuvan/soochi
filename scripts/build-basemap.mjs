/*
  Builds src/data/basemap.json, the background drawn behind the pins on /map.

    node scripts/build-basemap.mjs

  Source: Natural Earth (public domain), pinned to a release. Countries come
  from its India point-of-view file, because the default file draws Jammu &
  Kashmir, Ladakh and Arunachal Pradesh along lines of control.

  South Asia keeps more detail than the rest of the world, which is only seen
  zoomed out. Mapshaper runs through npx, as this is needed only when the
  source or the detail changes.
*/
import { execFileSync } from 'node:child_process'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const SOURCE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson'
const OUT = new URL('../src/data/basemap.json', import.meta.url)
const REGION = ['IND', 'PAK', 'NPL', 'BTN', 'BGD', 'LKA', 'MDV', 'MMR', 'AFG', 'CHN']
const REGION_BOX = '60,0,102,40'

// Names Natural Earth has not caught up with.
const RENAMED = {
  Allahabad: 'Prayagraj',
  Jullundur: 'Jalandhar',
  Nasik: 'Nashik',
  Sholapur: 'Solapur',
  Vishakhapatnam: 'Visakhapatnam',
}

const FILES = {
  countries: 'ne_10m_admin_0_countries_ind',
  states: 'ne_10m_admin_1_states_provinces_lines',
  rivers: 'ne_10m_rivers_lake_centerlines',
  lakes: 'ne_10m_lakes',
  places: 'ne_10m_populated_places_simple',
}

const dir = await mkdtemp(join(tmpdir(), 'basemap-'))
const path = (name) => join(dir, `${name}.json`)
const read = async (name) => JSON.parse(await readFile(path(name), 'utf8'))

const mapshaper = (...args) =>
  execFileSync('npx', ['--yes', 'mapshaper@0.8.31', ...args], {
    cwd: dir,
    stdio: 'inherit',
    // npx is a .cmd file on Windows, which Node only starts through a shell.
    shell: process.platform === 'win32',
  })

await Promise.all(
  Object.entries(FILES).map(async ([name, file]) => {
    const res = await fetch(`${SOURCE}/${file}.geojson`)
    if (!res.ok) throw new Error(`${file}: HTTP ${res.status}`)
    await writeFile(path(name), Buffer.from(await res.arrayBuffer()))
  }),
)

// Filtering here rather than in mapshaper keeps quoting out of the shell.
const keep = async (name, test, tag = () => ({})) => {
  const data = await read(name)
  data.features = data.features
    .filter((f) => test(f.properties))
    .map((f) => ({ ...f, properties: tag(f.properties) }))
  await writeFile(path(name), JSON.stringify(data))
}

const countries = (await read('countries')).features.map((f) => f.properties)
const places = (await read('places')).features.map((f) => f.properties)

await keep('countries', () => true, (p) => ({
  india: p.ADM0_A3 === 'IND',
  detail: REGION.includes(p.ADM0_A3) ? 1000 : 12000,
}))
await keep('states', (p) => p.ADM0_A3 === 'IND')
await keep('rivers', (p) => p.featurecla === 'River' && p.scalerank <= 5)
await keep('lakes', (p) => p.scalerank <= 1)

mapshaper(
  'countries.json', '-simplify', 'variable', 'interval=detail', 'keep-shapes',
  '-innerlines', '+', 'name=borders',
  '-target', 'countries', '-filter', 'india', '+', 'name=india',
  '-target', 'countries', '-dissolve', '+', 'name=land',
  '-o', 'precision=0.01', 'format=geojson', 'extension=.out.json', 'target=land,india,borders',
)
mapshaper('states.json', '-simplify', 'interval=1000', '-o', 'precision=0.01', 'states.out.json')
mapshaper('lakes.json', '-simplify', 'interval=12000', 'keep-shapes', '-o', 'precision=0.01', 'lakes.out.json')
mapshaper(
  'rivers.json', '-clip', `bbox=${REGION_BOX}`, '-simplify', 'interval=1000',
  '-dissolve', '-o', 'precision=0.01', 'rivers.out.json',
)

// Listed in drawing order.
const shapes = []
for (const layer of ['land', 'india', 'lakes', 'rivers', 'states', 'borders']) {
  const out = await read(`${layer}.out`)
  for (const geometry of out.geometries ?? out.features.map((f) => f.geometry)) {
    shapes.push({ type: 'Feature', properties: { layer }, geometry })
  }
}

const label = (layer, name, lng, lat, from, to) => ({
  type: 'Feature',
  properties: { layer, name, from, to },
  geometry: { type: 'Point', coordinates: [+lng.toFixed(2), +lat.toFixed(2)] },
})

const labels = [
  ...countries
    // Hong Kong and Macao are listed as countries but only crowd the coast.
    .filter((p) => p.MIN_LABEL <= 4 && !['HKG', 'MAC'].includes(p.ADM0_A3))
    .map((p) => label('country', p.NAME, p.LABEL_X, p.LABEL_Y, Math.ceil(p.MIN_LABEL) + 1, 5)),
  ...places
    // New Delhi and Delhi would print on top of each other.
    .filter((p) => p.name !== 'Delhi' && p.min_zoom <= (p.adm0_a3 === 'IND' ? 6 : 2.7))
    .map((p) =>
      label(
        'city', RENAMED[p.name] ?? p.name, p.longitude, p.latitude,
        p.scalerank <= 1 ? 4 : Math.ceil(p.min_zoom) + 1, 13,
      ),
    ),
]

await writeFile(OUT, JSON.stringify({ type: 'FeatureCollection', features: [...shapes, ...labels] }))
await rm(dir, { recursive: true })
