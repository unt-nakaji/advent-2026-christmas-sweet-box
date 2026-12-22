type Props = {
  opened: number
  total: number
}

export function CalendarProgress({ opened, total }: Props) {
  const isComplete = opened === total

  return (
    <footer className="calendar-progress">
      <progress value={opened} max={total} aria-label="開封の進み具合" />
      <p role="status">
        {isComplete
          ? `Merry Christmas! ${total}個すべて開封しました`
          : `開封済み ${opened}個 ／ 未開封 ${total - opened}個`}
      </p>
    </footer>
  )
}
