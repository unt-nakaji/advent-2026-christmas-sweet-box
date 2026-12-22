import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import App from '@/App'

test('アプリのタイトルを表示する', () => {
  render(<App />)
  expect(
    screen.getByRole('heading', { name: /私の考えた\s*さいきょうのお菓子BOX/ }),
  ).toBeInTheDocument()
})
