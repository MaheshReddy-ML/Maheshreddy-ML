import { createContext, useContext } from 'react'

export type PaletteApi = { open: (opts?: { listen?: boolean }) => void }
export const PaletteContext = createContext<PaletteApi>({ open: () => {} })
export const usePalette = () => useContext(PaletteContext)

/** Theme toggles are requested via a window event so any component (or the palette) can trigger one. */
export const THEME_EVENT = 'mr:toggle-theme'
