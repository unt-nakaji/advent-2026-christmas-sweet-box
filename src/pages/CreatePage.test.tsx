import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, test } from 'vitest'
import { presetSweets } from '@/data/sweets'
import { CreatePage } from '@/pages/CreatePage'
import { decodeCalendar } from '@/utils/compression'
import { DEFAULT_TITLE } from '@/utils/draft'

const click = (name: string | RegExp) => userEvent.click(screen.getByRole('button', { name }))
const type = (label: RegExp, text: string) => userEvent.type(screen.getByLabelText(label), text)

const goToSweets = async () => {
  render(<CreatePage />)
  await type(/タイトル/, '冬の箱')
  await type(/贈り主/, 'テスト')
  await click('お菓子を選ぶ')
}

const getSharedCalendar = () =>
  decodeCalendar(new URL(screen.getByLabelText<HTMLInputElement>('共有URL').value).hash.slice(1))

beforeEach(() => localStorage.clear())

test('タイトルや名前が空でも、既定のタイトルで発行できる', async () => {
  render(<CreatePage />)
  await click('お菓子を選ぶ')
  await click('残りをおまかせ')
  await click('完成させる')

  expect(getSharedCalendar()).toMatchObject({
    title: DEFAULT_TITLE,
    sender: undefined,
    recipient: undefined,
  })
  expect(screen.queryByText(/より$/)).not.toBeInTheDocument()
})

test('同じお菓子を重ねて選び、25個そろうと共有URLを発行できる', async () => {
  userEvent.setup() // jsdom にないクリップボードを補う
  await goToSweets()
  const { name } = presetSweets[0]
  await click(`${name}を箱に入れる`)
  await click(`${name}を箱に入れる（1番に選択中）`)
  expect(
    screen.getByRole('button', { name: `${name}を箱に入れる（1、2番に選択中）` }),
  ).toHaveTextContent('1・2')
  expect(screen.getByText('あと23個')).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: '完成させる' })).not.toBeInTheDocument()

  await click(`2番の${name}を取り出す`)
  await click(`${name}を箱に入れる（1番に選択中）`)
  await click('残りをおまかせ')
  await click('完成させる')

  const calendar = getSharedCalendar()
  expect(calendar).toMatchObject({ title: '冬の箱', sender: 'テスト' })
  expect(calendar?.sweets.slice(0, 2).map((sweet) => sweet.name)).toEqual([name, name])

  await userEvent.click(screen.getByRole('button', { name: 'URLをコピー' }))
  expect(await screen.findByText('URLをコピーしました')).toBeInTheDocument()
  expect(await navigator.clipboard.readText()).toBe(
    screen.getByLabelText<HTMLInputElement>('共有URL').value,
  )
})

test('オリジナルのお菓子はhttpsのURLだけ登録でき、下書きとして残る', async () => {
  await goToSweets()
  await click('オリジナル')
  await click('＋ お菓子を登録する')
  await type(/商品名/, '手作りクッキー')
  await type(/公式サイトURL/, 'http://example.com')
  await click('登録して箱に入れる')
  expect(screen.getByText(/https:\/\/ から始まる/)).toBeInTheDocument()

  await userEvent.clear(screen.getByLabelText(/公式サイトURL/))
  await type(/公式サイトURL/, 'https://example.com')
  await click('登録して箱に入れる')
  expect(screen.getByRole('button', { name: '1番 手作りクッキー' })).toBeInTheDocument()
  expect(localStorage.getItem('christmas-sweet-box:draft')).toContain('手作りクッキー')

  await click('1番の手作りクッキーを取り出す')
  expect(screen.getByText('あと25個')).toBeInTheDocument()
})
