import { create } from 'zustand'

interface FilterState {
  dateRange:   { from: Date; to: Date }
  departments: string[]
  airlines:    string[]
  hotelChains: string[]
  setDateRange:   (r: { from: Date; to: Date }) => void
  setDepartments: (d: string[]) => void
  setAirlines:    (a: string[]) => void
  setHotelChains: (c: string[]) => void
  reset:          () => void
}

const DEFAULT_DATE_RANGE = {
  from: new Date('2024-01-01'),
  to:   new Date('2024-03-31'),
}

export const useFilterStore = create<FilterState>((set) => ({
  dateRange:   DEFAULT_DATE_RANGE,
  departments: [],
  airlines:    [],
  hotelChains: [],
  setDateRange:   (r) => set({ dateRange: r }),
  setDepartments: (d) => set({ departments: d }),
  setAirlines:    (a) => set({ airlines: a }),
  setHotelChains: (c) => set({ hotelChains: c }),
  reset: () => set({ dateRange: DEFAULT_DATE_RANGE, departments: [], airlines: [], hotelChains: [] }),
}))
