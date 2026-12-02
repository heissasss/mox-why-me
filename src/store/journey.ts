import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { useShallow } from 'zustand/react/shallow'
import { EMPTY_JOURNEY, setAllocation, type JourneyState } from '../domain/journey'
import type { RoleId } from '../data/types'

interface JourneyActions {
  setRole: (role: RoleId) => void
  openCase: (id: string) => void
  answer: (ticketId: string, optionId: string) => void
  allocate: (initiativeId: string, value: number) => void
  reset: () => void
}

/** Прогресс сохраняется в localStorage — можно закрыть вкладку и вернуться. */
export const useJourney = create<JourneyState & JourneyActions>()(
  persist(
    (set) => ({
      ...EMPTY_JOURNEY,
      setRole: (role) => set({ role }),
      openCase: (id) => set((s) => (s.opened.includes(id) ? s : { opened: [...s.opened, id] })),
      answer: (ticketId, optionId) => set((s) => (s.answers[ticketId] ? s : { answers: { ...s.answers, [ticketId]: optionId } })),
      allocate: (id, value) => set((s) => ({ alloc: setAllocation(s.alloc, id, value) })),
      reset: () => set({ ...EMPTY_JOURNEY }),
    }),
    {
      name: 'zveno-journey-v1',
      storage: createJSONStorage(() => {
        try {
          return localStorage
        } catch {
          return sessionStorage
        }
      }),
      partialize: ({ role, opened, answers, alloc }) => ({ role, opened, answers, alloc }),
    },
  ),
)

export const selectJourney = (s: JourneyState): JourneyState => ({
  role: s.role,
  opened: s.opened,
  answers: s.answers,
  alloc: s.alloc,
})

/** Срез состояния без экшенов; useShallow — чтобы не было лишних ререндеров. */
export const useJourneyState = (): JourneyState => useJourney(useShallow(selectJourney))
