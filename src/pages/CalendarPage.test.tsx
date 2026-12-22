import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, test } from 'vitest'
import { sampleCalendar } from '@/data/sampleCalendar'
import { CalendarPage } from '@/pages/CalendarPage'
import type { CalendarData } from '@/types/calendar'
import { encodeCalendar } from '@/utils/compression'

const show = (calendar: CalendarData) => {
  location.hash = encodeCalendar(calendar)
  return render(<CalendarPage />)
}

const openDoor = (day: number) =>
  userEvent.click(screen.getByRole('button', { name: `${day}番の扉を開ける` }))

const closeModal = () => userEvent.click(screen.getByRole('button', { name: '閉じる' }))

beforeEach(() => {
  localStorage.clear()
  location.hash = ''
})

test('好きな扉を開けると商品詳細が表示され、履歴が再読み込み後も残る', async () => {
  const { unmount } = show(sampleCalendar)
  await openDoor(13)

  expect(screen.getByRole('heading', { name: sampleCalendar.sweets[12].name })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /公式サイトを見る/ })).toHaveAttribute(
    'href',
    sampleCalendar.sweets[12].officialUrl,
  )

  unmount()
  render(<CalendarPage />)
  expect(screen.getByRole('button', { name: /^13番.*開封済み/ })).toBeInTheDocument()
  expect(screen.getByRole('status')).toHaveTextContent('開封済み 1個 ／ 未開封 24個')
})

test('前後移動は開封済みの扉だけを対象にする', async () => {
  show(sampleCalendar)
  await openDoor(3)
  await closeModal()
  await openDoor(20)

  expect(screen.getByRole('button', { name: '次へ →' })).toBeDisabled()
  await userEvent.click(screen.getByRole('button', { name: '← 前へ' }))
  expect(screen.getByRole('heading', { name: sampleCalendar.sweets[2].name })).toBeInTheDocument()
})

test('別のカレンダーの開封履歴は混ざらない', async () => {
  const { unmount } = show(sampleCalendar)
  await openDoor(1)
  unmount()

  show({ ...sampleCalendar, id: '001-0a1b2c3d' })
  expect(screen.getByRole('status')).toHaveTextContent('開封済み 0個')
})

test('25個すべて開封すると完成メッセージを表示する', async () => {
  show(sampleCalendar)
  for (let day = 1; day <= 25; day++) {
    await openDoor(day)
    await closeModal()
  }
  expect(screen.getByRole('status')).toHaveTextContent('Merry Christmas!')
})

test('ハッシュが空、または壊れている場合は案内を表示する', () => {
  const { unmount } = render(<CalendarPage />)
  expect(screen.getByText('カレンダーが指定されていません')).toBeInTheDocument()
  unmount()

  location.hash = 'broken'
  render(<CalendarPage />)
  expect(screen.getByText('カレンダーを開けませんでした')).toBeInTheDocument()
})
