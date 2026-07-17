import type { Restaurant } from "./types"

const STORAGE_KEY = "lunchbox:restaurants"

function hasWindow() {
  return typeof window !== "undefined"
}

function readJson<T>(key: string, fallback: T): T {
  if (!hasWindow()) return fallback
  const raw = window.localStorage.getItem(key)
  if (!raw) return fallback
  try {
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function writeJson<T>(key: string, value: T) {
  if (!hasWindow()) return
  window.localStorage.setItem(key, JSON.stringify(value))
}

export function getRestaurants(): Restaurant[] {
  return readJson<Restaurant[]>(STORAGE_KEY, [])
}

export function saveRestaurants(restaurants: Restaurant[]) {
  writeJson(STORAGE_KEY, restaurants)
}

export function addRestaurant(restaurant: Restaurant): Restaurant[] {
  const list = getRestaurants()
  list.push(restaurant)
  saveRestaurants(list)
  return list
}

export function updateRestaurant(updated: Restaurant): Restaurant[] {
  const list = getRestaurants().map((r) =>
    r.id === updated.id ? updated : r
  )
  saveRestaurants(list)
  return list
}

export function deleteRestaurant(id: string): Restaurant[] {
  const list = getRestaurants().filter((r) => r.id !== id)
  saveRestaurants(list)
  return list
}

export function pickRandom(restaurants: Restaurant[]): Restaurant | null {
  if (restaurants.length === 0) return null
  // weighted random based on score^2
  const weights = restaurants.map((r) => Math.pow(r.score, 2))
  const totalWeight = weights.reduce((a, b) => a + b, 0)
  let random = Math.random() * totalWeight
  for (let i = 0; i < restaurants.length; i++) {
    random -= weights[i]
    if (random <= 0) return restaurants[i]
  }
  return restaurants[restaurants.length - 1]
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}
