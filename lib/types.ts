export type Language = "ru" | "kz"

export type MarkerType = "author" | "work" | "place"

export type PublishStatus = "published" | "draft" | "archived"

export type UserRole = "admin" | "editor"

export interface LocalizedString {
  ru: string
  kz: string
}

export interface Coordinates {
  lat: number
  lng: number
}

export interface Region {
  id: string
  slug: string
  name: LocalizedString
  type: "district" | "city"
}

export interface Author {
  id: string
  name: LocalizedString
  photo?: string
  biography: LocalizedString
  birthYear?: number
  deathYear?: number
  regionId: string
  coordinates?: Coordinates
  workIds: string[]
  placeIds: string[]
  status: PublishStatus
  createdAt: string
  updatedAt: string
}

export interface Work {
  id: string
  title: LocalizedString
  authorId: string
  coverImage?: string
  description: LocalizedString
  year?: number
  regionId?: string
  coordinates?: Coordinates
  status: PublishStatus
  createdAt: string
  updatedAt: string
}

export interface Place {
  id: string
  name: LocalizedString
  image?: string
  description: LocalizedString
  placeType: "monument" | "museum" | "house" | "street" | "park" | "other"
  regionId: string
  coordinates: Coordinates
  authorIds: string[]
  workIds: string[]
  status: PublishStatus
  createdAt: string
  updatedAt: string
}

export interface MapMarker {
  id: string
  type: MarkerType
  name: LocalizedString
  coordinates: Coordinates
  regionId: string
  entityId: string
}

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  createdAt: string
  lastLogin?: string
}

export interface SiteStats {
  totalAuthors: number
  totalWorks: number
  totalPlaces: number
  totalVisits: number
  visitsByMonth: { month: string; visits: number }[]
}

export interface NavItem {
  href: string
  labelKey: string
  icon?: string
}
