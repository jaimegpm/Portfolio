import { MAPS, type GameMap } from './maps'

const MIN_TYPO_LENGTH = 4

// Leaves letters and digits only, so "lerys" finds Lery's with its accent and its apostrophe.
function normalize(text: string) {
  return text
    .normalize('NFD')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
}

function isOneEditAway(left: string, right: string) {
  let start = 0
  while (start < Math.min(left.length, right.length) && left[start] === right[start]) start++
  if (left.length > right.length) return left.slice(start + 1) === right.slice(start)
  if (left.length < right.length) return left.slice(start) === right.slice(start + 1)
  return left.slice(start + 1) === right.slice(start + 1)
}

function scoreName(name: string, query: string) {
  if (name === query) return 3000
  const index = name.indexOf(query)
  const extra = name.length - query.length
  if (index === 0) return 2000 - extra
  if (index > 0) return 1200 - index - extra
  if (query.length < MIN_TYPO_LENGTH) return 0
  const lengths = [query.length - 1, query.length, query.length + 1]
  return lengths.some((length) => isOneEditAway(query, name.slice(0, length))) ? 400 - extra : 0
}

// Ranks the maps the same way the app does, from the closest name to the furthest.
export function searchMaps(text: string): GameMap[] {
  const query = normalize(text)
  if (!query) return []
  return MAPS.map((map) => ({ map, score: scoreName(normalize(map.name), query) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.map.name.localeCompare(b.map.name))
    .map(({ map }) => map)
}
