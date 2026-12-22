import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type Announcements,
  type DragEndEvent,
  type UniqueIdentifier,
} from '@dnd-kit/core'
import {
  arraySwap,
  rectSwappingStrategy,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { ChristmasDay } from '@/components/calendar/ChristmasDay'
import { SweetIllustration } from '@/components/sweets/SweetIllustration'
import type { Slot } from '@/types/draft'

type SlotProps = {
  slot: Slot
  day: number
  onRemove: () => void
}

function BoxSlot({ slot: { key, sweet }, day, onRemove }: SlotProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: key,
    disabled: { draggable: !sweet },
  })

  return (
    <li
      ref={setNodeRef}
      className={`box-slot${isDragging ? ' box-slot--dragging' : ''}`}
      style={{ transform: CSS.Translate.toString(transform), transition }}
    >
      <span className="box-slot__day">{day}</span>
      {sweet && (
        <>
          <button
            type="button"
            className="box-slot__sweet"
            title={sweet.name}
            {...attributes}
            {...listeners}
            aria-label={`${day}番 ${sweet.name}`}
          >
            <SweetIllustration id={sweet.illustrationId} />
          </button>
          <button
            type="button"
            className="box-slot__remove"
            aria-label={`${day}番の${sweet.name}を取り出す`}
            onClick={onRemove}
          >
            ×
          </button>
        </>
      )}
    </li>
  )
}

type Props = {
  slots: Slot[]
  onChange: (slots: Slot[]) => void
  onRemove: (key: string) => void
}

export function BoxEditor({ slots, onChange, onRemove }: Props) {
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  const indexOf = (id: UniqueIdentifier) => slots.findIndex(({ key }) => key === id)

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (over && active.id !== over.id) {
      onChange(arraySwap(slots, indexOf(active.id), indexOf(over.id)))
    }
  }

  const announcements: Announcements = {
    onDragStart: ({ active }) => `${indexOf(active.id) + 1}番を持ち上げました`,
    onDragOver: ({ over }) => (over ? `${indexOf(over.id) + 1}番の上にあります` : undefined),
    onDragEnd: ({ over }) => (over ? `${indexOf(over.id) + 1}番と入れ替えました` : undefined),
    onDragCancel: () => '移動を取り消しました',
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
      accessibility={{
        announcements,
        screenReaderInstructions: {
          draggable: 'スペースキーで持ち上げ、矢印キーで移動、もう一度スペースキーで確定します。',
        },
      }}
    >
      <SortableContext items={slots.map(({ key }) => key)} strategy={rectSwappingStrategy}>
        <div className="calendar-stage">
          <ol className="calendar-grid">
            {slots.map((slot, index) => (
              <BoxSlot
                key={slot.key}
                slot={slot}
                day={index + 1}
                onRemove={() => onRemove(slot.key)}
              />
            ))}
            <ChristmasDay />
          </ol>
        </div>
      </SortableContext>
    </DndContext>
  )
}
