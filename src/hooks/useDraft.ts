import { useEffect, useState } from 'react'
import type { Sweet } from '@/types/calendar'
import type { BasicInfo, Draft, Slot } from '@/types/draft'
import { createEmptyDraft, fillEmptySlots, loadDraft, saveDraft } from '@/utils/draft'

const placeInFirstEmpty = (slots: Slot[], sweet: Sweet): Slot[] => {
  const target = slots.findIndex((slot) => slot.sweet === null)
  return slots.map((slot, index) => (index === target ? { ...slot, sweet } : slot))
}

export function useDraft() {
  const [draft, setDraft] = useState<Draft>(loadDraft)

  useEffect(() => saveDraft(draft), [draft])

  const updateSlots = (update: (slots: Slot[]) => Slot[]) =>
    setDraft((current) => ({ ...current, slots: update(current.slots) }))

  return {
    draft,
    setInfo: (patch: Partial<BasicInfo>) =>
      setDraft((current) => ({ ...current, info: { ...current.info, ...patch } })),
    addSweet: (sweet: Sweet) => updateSlots((slots) => placeInFirstEmpty(slots, sweet)),
    addCustomSweet: (sweet: Sweet) =>
      setDraft((current) => ({
        ...current,
        customSweets: [...current.customSweets, sweet],
        slots: placeInFirstEmpty(current.slots, sweet),
      })),
    removeSweet: (key: string) =>
      updateSlots((slots) =>
        slots.map((slot) => (slot.key === key ? { ...slot, sweet: null } : slot)),
      ),
    fillRest: (candidates: Sweet[]) => updateSlots((slots) => fillEmptySlots(slots, candidates)),
    setSlots: (slots: Slot[]) => updateSlots(() => slots),
    reset: () => setDraft(createEmptyDraft()),
  }
}
