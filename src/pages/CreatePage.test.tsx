import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, test } from 'vitest'
import { presetSweets } from '@/data/sweets'
import { CreatePage } from '@/pages/CreatePage'
import { decodeCalendar } from '@/utils/compression'

const click = (name: string | RegExp) => userEvent.click(screen.getByRole('button', { name }))
const type = (label: RegExp, text: string) => userEvent.type(screen.getByLabelText(label), text)

const getSharedCalendar = () =>
  decodeCalendar(new URL(screen.getByLabelText<HTMLInputElement>('共有URL').value).hash.slice(1))

beforeEach(() => localStorage.clear())

test('同じお菓子を重ねて選び、24個そろうと共有URLを発行できる', async () => {
  userEvent.setup() // jsdom にないクリップボードを補う
  render(<CreatePage />)
  const { name } = presetSweets[0]
  await click(`${name}を箱に入れる`)
  await click(`${name}を箱に入れる（1番に選択中）`)
  expect(
    screen.getByRole('button', { name: `${name}を箱に入れる（1、2番に選択中）` }),
  ).toHaveTextContent('1・2')
  expect(screen.getByText('あと22個')).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: '完成させる' })).not.toBeInTheDocument()

  await click(`2番の${name}を取り出す`)
  await click(`${name}を箱に入れる（1番に選択中）`)
  await click('残りをおまかせ')
  await click('完成させる')

  const calendar = getSharedCalendar()
  expect(calendar?.sweets.slice(0, 2).map((sweet) => sweet.name)).toEqual([name, name])

  await userEvent.click(screen.getByRole('button', { name: 'URLをコピー' }))
  expect(await screen.findByText('URLをコピーしました')).toBeInTheDocument()
  expect(await navigator.clipboard.readText()).toBe(
    screen.getByLabelText<HTMLInputElement>('共有URL').value,
  )
})

test('オリジナルのお菓子は商品名だけで登録でき、下書きに残り、共有できる', async () => {
  render(<CreatePage />)
  await click('オリジナル')
  await click('＋ お菓子を登録する')
  await click('登録して箱に入れる')
  expect(screen.getByText('商品名を入力してください')).toBeInTheDocument()

  expect(screen.getAllByRole('textbox')).toHaveLength(1)
  await type(/商品名/, 'あ'.repeat(25))
  expect(screen.getByLabelText(/商品名/)).toHaveValue('あ'.repeat(20))
  await userEvent.clear(screen.getByLabelText(/商品名/))
  await type(/商品名/, '手作りクッキー')
  await click('登録して箱に入れる')
  expect(localStorage.getItem('christmas-sweet-box:draft')).toContain('手作りクッキー')

  await click('1番の手作りクッキーを取り出す')
  expect(screen.getByText('あと24個')).toBeInTheDocument()

  await click('手作りクッキーを箱に入れる')
  await click('残りをおまかせ')
  await click('完成させる')
  expect(getSharedCalendar()?.sweets[0].name).toBe('手作りクッキー')
})

test('以前の下書きに残る個人情報やリンクは、開いた時点で消える', () => {
  const custom = {
    id: 'custom-old',
    name: '手作りクッキー',
    officialUrl: 'https://example.com/',
    illustrationId: 'cookie',
    comment: '秘密のコメント',
    source: 'custom',
  }
  localStorage.setItem(
    'christmas-sweet-box:draft',
    JSON.stringify({
      info: { title: '冬の箱', sender: '山田', recipient: '', message: '' },
      slots: [{ key: 'slot-1', sweet: custom }],
      customSweets: [custom],
    }),
  )
  render(<CreatePage />)

  expect(screen.getByRole('button', { name: '1番 手作りクッキー' })).toBeInTheDocument()
  expect(localStorage.getItem('christmas-sweet-box:draft')).not.toMatch(/山田|example|秘密/)
})
